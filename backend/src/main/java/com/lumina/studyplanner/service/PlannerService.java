package com.lumina.studyplanner.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.IntStream;

@Service
public class PlannerService {

    private final JdbcTemplate db;
    private final RestTemplate http;
    private final String aiUrl;

    public PlannerService(JdbcTemplate db, RestTemplate http, @Value("${app.ai-service-url}") String aiUrl) {
        this.db = db;
        this.http = http;
        this.aiUrl = aiUrl;
    }

    public Map<String, Object> overview(long uid) {
        String name = db.queryForObject("select full_name from app_users where id=?", String.class, uid);
        Integer userSem = db.queryForObject("select semester from student_profiles where user_id=?", Integer.class, uid);
        int currentSem = userSem != null && userSem > 0 ? userSem : 5;

        int courses = db.queryForObject(
                "select count(*) from enrollments e join courses c on e.course_id=c.id where e.user_id=? and c.semester=?",
                Integer.class, uid, currentSem
        );
        int complete = db.queryForObject("select count(*) from study_tasks where user_id=? and status='COMPLETED'", Integer.class, uid);
        int all = db.queryForObject("select count(*) from study_tasks where user_id=?", Integer.class, uid);
        Double accuracy = db.queryForObject("select coalesce(avg(accuracy),0) from quiz_sessions where user_id=? and submitted_at is not null", Double.class, uid);
        int weak = db.queryForObject("select count(*) from weak_predictions where user_id=? and level='HIGH'", Integer.class, uid);

        List<Map<String, Object>> metrics = List.of(
                Map.of("label", "Current Sem Courses", "value", String.valueOf(courses), "detail", "Semester " + currentSem + " subjects"),
                Map.of("label", "Average Accuracy", "value", Math.round(accuracy) + "%", "detail", "From submitted quizzes"),
                Map.of("label", "Study Sessions", "value", String.valueOf(complete), "detail", "Completed study tasks"),
                Map.of("label", "Focus Areas", "value", String.valueOf(weak), "detail", "Topics needing attention")
        );

        List<Map<String, Object>> tasks = db.query(
                "select id, title, topic, minutes from study_tasks where user_id=? and status='PENDING' order by scheduled_for limit 5",
                (r, n) -> Map.of("id", r.getLong("id"), "title", r.getString("title"), "topic", r.getString("topic"), "minutes", r.getInt("minutes")),
                uid
        );

        List<Map<String, Object>> weakTopics = db.query(
                "select wp.topic, wp.mastery, wp.level, coalesce(c.name, 'Core Topic') course from weak_predictions wp left join courses c on wp.course_id=c.id where wp.user_id=? order by wp.weakness_score desc limit 5",
                (r, n) -> Map.of("topic", r.getString("topic"), "mastery", r.getInt("mastery"), "level", r.getString("level"), "course", r.getString("course")),
                uid
        );

        List<Map<String, Object>> weekly = IntStream.rangeClosed(0, 6).mapToObj(i -> {
            LocalDate d = LocalDate.now().minusDays(6 - i);
            Integer minutes = db.queryForObject(
                    "select coalesce(sum(minutes),0) from study_tasks where user_id=? and status='COMPLETED' and date(completed_at)=?",
                    Integer.class, uid, d
            );
            return Map.<String, Object>of("label", d.getDayOfWeek().toString().substring(0, 3), "value", minutes);
        }).toList();

        return Map.of(
                "firstName", name != null ? name.split(" ")[0] : "Student",
                "currentSemester", currentSem,
                "metrics", metrics,
                "nextTasks", tasks,
                "weakTopics", weakTopics,
                "weeklyProgress", weekly,
                "completionPercent", all == 0 ? 0 : (int) Math.round(complete * 100.0 / all)
        );
    }

    public List<Map<String, Object>> courses(long uid, Integer semesterFilter) {
        Integer userSem = db.queryForObject("select semester from student_profiles where user_id=?", Integer.class, uid);
        int activeSem = (semesterFilter != null && semesterFilter > 0) ? semesterFilter : (userSem != null && userSem > 0 ? userSem : 5);

        // Auto enroll student in active semester courses if not already enrolled
        List<Long> semCourseIds = db.query("select id from courses where semester=?", (r, n) -> r.getLong(1), activeSem);
        for (Long cId : semCourseIds) {
            db.update("insert ignore into enrollments(user_id, course_id, status) values(?,?,'ACTIVE')", uid, cId);
        }

        return db.query(
                "select c.id, c.code, c.name, c.semester, c.credits, c.description, coalesce(round(avg(e.completion_percent)),0) completion " +
                        "from courses c left join enrollments e on e.course_id=c.id and e.user_id=? " +
                        "where c.semester=? " +
                        "group by c.id order by c.code",
                (r, n) -> {
                    long id = r.getLong("id");
                    List<String> topics = db.query("select title from topics where course_id=? limit 4", (rs, row) -> rs.getString(1), id);
                    return Map.<String, Object>of(
                            "id", id,
                            "code", r.getString("code"),
                            "name", r.getString("name"),
                            "semester", r.getInt("semester"),
                            "credits", r.getInt("credits"),
                            "description", r.getString("description") != null ? r.getString("description") : "",
                            "completionPercent", r.getInt("completion"),
                            "topics", topics
                    );
                },
                uid, activeSem
        );
    }

    public List<Map<String, Object>> getWeakTopics(long uid) {
        return db.query(
                "select wp.topic, wp.mastery, wp.weakness_score, wp.level, coalesce(c.name, 'Curriculum') course " +
                        "from weak_predictions wp left join courses c on wp.course_id=c.id where wp.user_id=? order by wp.weakness_score desc",
                (r, n) -> Map.of(
                        "topic", r.getString("topic"),
                        "mastery", r.getInt("mastery"),
                        "weaknessScore", r.getDouble("weakness_score"),
                        "level", r.getString("level"),
                        "course", r.getString("course")
                ),
                uid
        );
    }

    public void analyzeStudentWeakness(long uid) {
        List<String> allTopics = db.query("select distinct title from topics limit 12", (r, n) -> r.getString(1));
        for (String topic : allTopics) {
            Integer totalQ = db.queryForObject("select coalesce(sum(total_questions),0) from quiz_sessions where user_id=? and topic=?", Integer.class, uid, topic);
            Integer correctQ = db.queryForObject("select coalesce(sum(correct_answers),0) from quiz_sessions where user_id=? and topic=?", Integer.class, uid, topic);
            int accuracy = totalQ > 0 ? (int) Math.round(correctQ * 100.0 / totalQ) : 48;
            upsertWeakness(uid, topic, accuracy, Math.max(totalQ, 1), correctQ);
        }
    }

    @Transactional
    public void generatePlan(long uid) {
        db.update("delete from study_tasks where user_id=? and status='PENDING'", uid);
        Integer min = db.queryForObject("select coalesce(study_minutes_per_day,60) from student_profiles where user_id=?", Integer.class, uid);
        List<Map<String, Object>> focus = db.query(
                "select topic, coalesce(mastery,0) mastery from weak_predictions where user_id=? order by weakness_score desc limit 7",
                (r, n) -> Map.of("topic", r.getString(1), "mastery", r.getInt(2)),
                uid
        );

        if (focus.isEmpty()) {
            focus = List.of(
                    Map.of("topic", "Relational Normalization & SQL", "mastery", 40),
                    Map.of("topic", "Supervised Machine Learning", "mastery", 45),
                    Map.of("topic", "CPU Scheduling & Synchronization", "mastery", 50),
                    Map.of("topic", "Transformers & Attention Mechanisms", "mastery", 55)
            );
        }

        for (int i = 0; i < focus.size(); i++) {
            Map<String, Object> f = focus.get(i);
            LocalDate date = LocalDate.now().plusDays(i);
            int minutes = Math.min(Math.max((min != null ? min : 60), 30), 120);
            String title = (i % 2 == 0 ? "Review & Master " : "Practice Assessment on ") + f.get("topic");
            db.update(
                    "insert into study_tasks(user_id, title, topic, minutes, type, status, scheduled_for) values(?,?,?,?,?,'PENDING',?)",
                    uid, title, f.get("topic"), minutes, i % 2 == 0 ? "FOCUSED_REVISION" : "ADAPTIVE_PRACTICE", date
            );
        }
    }

    public List<Map<String, Object>> plan(long uid) {
        return db.query(
                "select id, title, topic, minutes, type, status, scheduled_for from study_tasks where user_id=? order by scheduled_for, id",
                (r, n) -> {
                    LocalDate d = r.getDate("scheduled_for").toLocalDate();
                    String dayName = d.getDayOfWeek().name();
                    String formattedDay = dayName.substring(0, 1) + dayName.substring(1).toLowerCase();
                    return Map.<String, Object>of(
                            "id", r.getLong("id"),
                            "title", r.getString("title"),
                            "topic", r.getString("topic"),
                            "minutes", r.getInt("minutes"),
                            "type", r.getString("type"),
                            "status", r.getString("status"),
                            "date", d.toString(),
                            "dayLabel", formattedDay + " (" + d.format(DateTimeFormatter.ofPattern("dd MMM")) + ")"
                    );
                },
                uid
        );
    }

    public void complete(long uid, long task) {
        if (db.update("update study_tasks set status='COMPLETED', completed_at=now() where id=? and user_id=?", task, uid) == 0) {
            throw new NoSuchElementException("Study task not found.");
        }
    }

    @Transactional
    public Map<String, Object> generateQuiz(long uid, String topic, String difficulty, int count) {
        Long topicId = db.query("select id from topics where lower(title)=lower(?) limit 1", rs -> rs.next() ? rs.getLong(1) : null, topic);
        List<Map<String, Object>> questions = db.query(
                "select id, prompt, option_a, option_b, option_c, option_d from question_bank where (topic_id=? or ? is null) and difficulty=? order by rand() limit ?",
                (r, n) -> Map.<String, Object>of(
                        "id", r.getLong("id"),
                        "prompt", r.getString("prompt"),
                        "options", List.of(r.getString("option_a"), r.getString("option_b"), r.getString("option_c"), r.getString("option_d"))
                ),
                topicId, topicId, difficulty, count
        );

        if (questions.isEmpty()) {
            questions = db.query(
                    "select id, prompt, option_a, option_b, option_c, option_d from question_bank order by rand() limit ?",
                    (r, n) -> Map.<String, Object>of(
                            "id", r.getLong("id"),
                            "prompt", r.getString("prompt"),
                            "options", List.of(r.getString("option_a"), r.getString("option_b"), r.getString("option_c"), r.getString("option_d"))
                    ),
                    count
            );
        }

        if (questions.isEmpty()) {
            throw new NoSuchElementException("Question bank is empty. Please run database seeds.");
        }

        db.update("insert into quiz_sessions(user_id, topic, difficulty, total_questions, created_at) values(?,?,?,?,now())", uid, topic, difficulty, questions.size());
        Long id = db.queryForObject("select last_insert_id()", Long.class);
        for (Map<String, Object> q : questions) {
            db.update("insert into quiz_session_questions(session_id, question_id) values(?,?)", id, q.get("id"));
        }

        return Map.of("id", id, "topic", topic, "questions", questions);
    }

    @Transactional
    public Map<String, Object> submitQuiz(long uid, long quiz, List<Map<String, Object>> answers) {
        Integer owned = db.queryForObject("select count(*) from quiz_sessions where id=? and user_id=? and submitted_at is null", Integer.class, quiz, uid);
        if (owned == null || owned == 0) {
            throw new IllegalArgumentException("Quiz is unavailable or has already been submitted.");
        }

        int correct = 0;
        List<Map<String, Object>> feedback = new ArrayList<>();
        for (Map<String, Object> a : answers) {
            long q = ((Number) a.get("questionId")).longValue();
            String selected = String.valueOf(a.get("answer"));
            List<Map<String, Object>> row = db.query(
                    "select qb.correct_answer, qb.explanation from question_bank qb join quiz_session_questions sq on sq.question_id=qb.id where sq.session_id=? and qb.id=?",
                    (r, n) -> Map.of("answer", r.getString(1), "explanation", r.getString(2)),
                    quiz, q
            );
            if (row.isEmpty()) continue;
            boolean ok = selected.equalsIgnoreCase(row.get(0).get("answer").toString());
            if (ok) correct++;
            db.update("insert into quiz_answers(session_id, question_id, selected_answer, is_correct) values(?,?,?,?)", quiz, q, selected, ok);
            feedback.add(Map.of("question", q, "correct", ok, "explanation", row.get(0).get("explanation")));
        }

        int total = db.queryForObject("select total_questions from quiz_sessions where id=?", Integer.class, quiz);
        int accuracy = total == 0 ? 0 : (int) Math.round(correct * 100.0 / total);
        db.update("update quiz_sessions set correct_answers=?, accuracy=?, submitted_at=now() where id=?", correct, accuracy, quiz);

        String topic = db.queryForObject("select topic from quiz_sessions where id=?", String.class, quiz);
        upsertWeakness(uid, topic, accuracy, total, correct);

        return Map.of(
                "accuracy", accuracy,
                "correctAnswers", correct,
                "totalQuestions", total,
                "summary", accuracy >= 75 ? "Excellent performance! High conceptual mastery demonstrated." :
                        accuracy >= 50 ? "Solid effort! Continued practice on weak points recommended." :
                                "Important starting diagnostic! Dedicate study sessions to this topic.",
                "feedback", feedback
        );
    }

    public List<Map<String, Object>> quizHistory(long uid) {
        return db.query(
                "select qs.id, qs.topic, qs.difficulty, qs.total_questions, qs.correct_answers, qs.accuracy, " +
                        "date_format(qs.submitted_at, '%d %b %Y, %H:%i') sub_date " +
                        "from quiz_sessions qs where qs.user_id=? and qs.submitted_at is not null order by qs.id desc",
                (r, n) -> Map.of(
                        "id", r.getLong("id"),
                        "topic", r.getString("topic"),
                        "difficulty", r.getString("difficulty") != null ? r.getString("difficulty") : "MEDIUM",
                        "totalQuestions", r.getInt("total_questions"),
                        "correctAnswers", r.getInt("correct_answers"),
                        "accuracy", r.getInt("accuracy"),
                        "date", r.getString("sub_date") != null ? r.getString("sub_date") : "Recent"
                ),
                uid
        );
    }

    private void upsertWeakness(long uid, String topic, int accuracy, int questions, int correct) {
        Long course = db.query("select course_id from topics where lower(title)=lower(?) limit 1", rs -> rs.next() ? rs.getLong(1) : null, topic);
        int attempts = db.queryForObject("select count(*) from quiz_sessions where user_id=? and submitted_at is not null", Integer.class, uid);
        Integer minutes = db.queryForObject("select coalesce(study_minutes_per_day,60) from student_profiles where user_id=?", Integer.class, uid);
        double weakness = (100 - accuracy) / 100.0;
        String level = accuracy < 45 ? "HIGH" : accuracy < 70 ? "MEDIUM" : "LOW";
        String source = "DETERMINISTIC_EVIDENCE_MODEL";

        try {
            Map prediction = http.postForObject(
                    aiUrl + "/weak-topics/predict",
                    Map.of(
                            "quiz_attempts", Math.max(1, attempts),
                            "questions_attempted", questions,
                            "correct_answers", correct,
                            "incorrect_answers", questions - correct,
                            "quiz_accuracy_percent", accuracy,
                            "study_hours_per_week", Math.max(1, (minutes != null ? minutes : 60) * 7 / 60.0)
                    ),
                    Map.class
            );
            if (prediction != null) {
                Object prob = prediction.get("weakness_probability");
                if (prob instanceof Number n) weakness = n.doubleValue();
                if (prediction.get("level") != null) level = String.valueOf(prediction.get("level"));
                if (prediction.get("source") != null) source = String.valueOf(prediction.get("source"));
            }
        } catch (Exception ignored) {}

        int mastery = (int) Math.round((1 - weakness) * 100);
        Integer exists = db.queryForObject("select count(*) from weak_predictions where user_id=? and topic=?", Integer.class, uid, topic);
        if (exists != null && exists > 0) {
            db.update("update weak_predictions set mastery=?, weakness_score=?, level=?, source=?, course_id=?, updated_at=now() where user_id=? and topic=?",
                    mastery, weakness, level, source, course, uid, topic);
        } else {
            db.update("insert into weak_predictions(user_id, course_id, topic, mastery, weakness_score, level, source, updated_at) values(?,?,?,?,?,?,?,now())",
                    uid, course, topic, mastery, weakness, level, source);
        }
    }

    public Map<String, Object> notes(String topic) {
        try {
            Map response = http.postForObject(aiUrl + "/notes/retrieve", Map.of("topic", topic, "limit", 4), Map.class);
            if (response != null) return response;
        } catch (Exception ignored) {}

        return Map.of(
                "title", topic,
                "sections", List.of(
                        Map.of("heading", "Conceptual Foundation", "content", topic + " is an essential engineering syllabus concept. Focus on formal definitions, algorithm invariants, and problem-solving patterns."),
                        Map.of("heading", "Step-by-Step Breakdown", "content", "1. Define problem inputs and boundary constraints.\n2. Apply the canonical algorithm/technique.\n3. Analyze complexity (Big-O time and auxiliary space).\n4. Test against corner cases."),
                        Map.of("heading", "Practice Verification", "content", "Explain this concept in your own words, trace one numerical example by hand, and take an adaptive practice quiz.")
                ),
                "sources", List.of("Learnova AI Standard Engineering Curriculum Knowledge Engine")
        );
    }

    public Map<String, Object> chat(long uid, String message) {
        try {
            Map response = http.postForObject(aiUrl + "/assistant/chat", Map.of("message", message, "student_id", uid), Map.class);
            if (response != null) return response;
        } catch (Exception ignored) {}

        return Map.of(
                "answer", "Based on your academic course materials: When studying " + message + ", ensure you break down the mathematical foundations first, review step-by-step examples, and complete an adaptive quiz to identify any lingering gaps.",
                "sources", List.of("Learnova Syllabus Curriculum")
        );
    }

    public Map<String, Object> analytics(long uid) {
        List<Map<String, Object>> subject = db.query(
                "select coalesce(c.name, 'Foundational') label, round(avg(q.accuracy)) value " +
                        "from quiz_sessions q left join topics t on lower(t.title)=lower(q.topic) left join courses c on c.id=t.course_id " +
                        "where q.user_id=? and q.submitted_at is not null group by c.name",
                (r, n) -> Map.of("label", r.getString(1), "value", r.getInt(2)),
                uid
        );

        List<Map<String, Object>> trend = db.query(
                "select date_format(submitted_at, '%d %b') label, round(avg(accuracy)) value " +
                        "from quiz_sessions where user_id=? and submitted_at is not null group by date(submitted_at) order by date(submitted_at)",
                (r, n) -> Map.of("label", r.getString(1), "value", r.getInt(2)),
                uid
        );

        return Map.of("subjectAccuracy", subject, "masteryTrend", trend);
    }
}
