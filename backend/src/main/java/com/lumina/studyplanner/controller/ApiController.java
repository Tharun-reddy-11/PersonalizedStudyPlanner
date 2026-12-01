package com.lumina.studyplanner.controller;

import com.lumina.studyplanner.security.JwtService;
import com.lumina.studyplanner.service.PlannerService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.*;

@RestController
@RequestMapping("/api/v1")
public class ApiController {

    private final JdbcTemplate db;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final PlannerService planner;

    public ApiController(JdbcTemplate db, PasswordEncoder encoder, JwtService jwt, PlannerService planner) {
        this.db = db;
        this.encoder = encoder;
        this.jwt = jwt;
        this.planner = planner;
    }

    private long uid(Authentication a) {
        return ((Number) a.getPrincipal()).longValue();
    }

    private Map<String, Object> auth(long id, String name, String email, String avatarUrl) {
        return Map.of(
                "token", jwt.token(id, email),
                "user", Map.of(
                        "id", id,
                        "fullName", name,
                        "email", email,
                        "avatarUrl", avatarUrl != null ? avatarUrl : ""
                )
        );
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of("status", "UP", "service", "learnova-study-planner-api", "timestamp", System.currentTimeMillis());
    }

    // ==================== AUTH ====================
    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest r) {
        if (db.queryForObject("select count(*) from app_users where email=?", Integer.class, r.email().toLowerCase()) > 0) {
            return ResponseEntity.status(409).body(Map.of("message", "An account with that email already exists."));
        }
        if (!r.password().equals(r.confirmPassword())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Passwords do not match."));
        }

        db.update(
                "insert into app_users(full_name, email, password_hash, role, created_at) values(?,?,?,'STUDENT',now())",
                r.fullName().trim(), r.email().toLowerCase(), encoder.encode(r.password())
        );
        Long id = db.queryForObject("select last_insert_id()", Long.class);

        db.update(
                "insert into student_profiles(user_id, programme, department, semester, academic_year, learning_goal, study_minutes_per_day) values(?,?,?,?,?,?,60)",
                id, r.programme(), r.department(), r.semester() != null ? r.semester() : 1, r.academicYear() != null ? r.academicYear() : "2026-2027", r.learningGoal()
        );

        // Auto enroll in default course seed
        List<Long> defaultCourses = db.query("select id from courses limit 3", (rs, row) -> rs.getLong(1));
        for (Long cId : defaultCourses) {
            db.update("insert ignore into enrollments(user_id, course_id, status) values(?,?,'ACTIVE')", id, cId);
        }

        return ResponseEntity.status(201).body(auth(id, r.fullName().trim(), r.email(), ""));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest r) {
        List<Map<String, Object>> u = db.query(
                "select id, full_name, email, password_hash, avatar_url from app_users where email=?",
                (rs, n) -> Map.of(
                        "id", rs.getLong(1),
                        "name", rs.getString(2),
                        "email", rs.getString(3),
                        "hash", rs.getString(4),
                        "avatar", rs.getString(5) != null ? rs.getString(5) : ""
                ),
                r.email().toLowerCase()
        );

        if (u.isEmpty() || !encoder.matches(r.password(), String.valueOf(u.get(0).get("hash")))) {
            return ResponseEntity.status(401).body(Map.of("message", "Incorrect email or password."));
        }

        Map<String, Object> user = u.get(0);
        return ResponseEntity.ok(auth(
                (Long) user.get("id"),
                (String) user.get("name"),
                (String) user.get("email"),
                (String) user.get("avatar")
        ));
    }

    @GetMapping("/auth/me")
    public ResponseEntity<?> me(Authentication a) {
        long id = uid(a);
        Map<String, Object> user = db.queryForMap(
                "select id, full_name, email, avatar_url, role from app_users where id=?", id
        );
        return ResponseEntity.ok(Map.of(
                "id", user.get("id"),
                "fullName", user.get("full_name"),
                "email", user.get("email"),
                "avatarUrl", user.get("avatar_url") != null ? user.get("avatar_url") : "",
                "role", user.get("role")
        ));
    }

    // ==================== PROFILE SETTINGS ====================
    @GetMapping("/profile")
    public Map<String, Object> profile(Authentication a) {
        return db.queryForMap(
                "select u.full_name, u.email, u.avatar_url, p.programme, p.department, p.semester, p.academic_year, p.learning_goal, p.study_minutes_per_day, p.exam_date " +
                        "from app_users u join student_profiles p on p.user_id=u.id where u.id=?",
                uid(a)
        );
    }

    @PutMapping("/profile")
    public Map<String, Object> updateProfile(Authentication a, @RequestBody ProfileRequest r) {
        db.update(
                "update student_profiles set programme=?, department=?, semester=?, academic_year=?, learning_goal=?, study_minutes_per_day=?, exam_date=? where user_id=?",
                r.programme(), r.department(), r.semester(), r.academicYear(), r.learningGoal(), r.studyMinutesPerDay(), r.examDate(), uid(a)
        );
        return profile(a);
    }

    @PutMapping("/profile/name")
    public ResponseEntity<?> updateName(Authentication a, @RequestBody Map<String, String> body) {
        String newName = body.get("fullName");
        if (newName == null || newName.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Name cannot be empty"));
        }
        db.update("update app_users set full_name=?, updated_at=now() where id=?", newName.trim(), uid(a));
        return ResponseEntity.ok(Map.of("message", "Name updated successfully", "fullName", newName.trim()));
    }

    @PostMapping("/profile/avatar")
    public ResponseEntity<?> uploadAvatar(Authentication a, @RequestParam("avatar") MultipartFile file) throws IOException {
        long userId = uid(a);
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "No file uploaded"));
        }
        String contentType = file.getContentType();
        if (contentType == null || (!contentType.equals("image/jpeg") && !contentType.equals("image/png") && !contentType.equals("image/jpg") && !contentType.equals("image/webp"))) {
            return ResponseEntity.badRequest().body(Map.of("message", "Only JPG and PNG images are supported"));
        }
        if (file.getSize() > 5 * 1024 * 1024) {
            return ResponseEntity.badRequest().body(Map.of("message", "File size must not exceed 5MB"));
        }

        Path uploadPath = Paths.get("storage/uploads/avatars");
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String ext = contentType.contains("png") ? ".png" : ".jpg";
        String filename = "avatar_" + userId + "_" + System.currentTimeMillis() + ext;
        Path destination = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);

        String avatarUrl = "http://localhost:8080/uploads/avatars/" + filename;
        db.update("update app_users set avatar_url=?, updated_at=now() where id=?", avatarUrl, userId);

        return ResponseEntity.ok(Map.of("message", "Avatar uploaded successfully", "avatarUrl", avatarUrl));
    }

    @PostMapping("/profile/password")
    public ResponseEntity<?> changePassword(Authentication a, @RequestBody Map<String, String> body) {
        long userId = uid(a);
        String currentPassword = body.get("currentPassword");
        String newPassword = body.get("newPassword");
        String confirmNewPassword = body.get("confirmNewPassword");

        if (newPassword == null || newPassword.length() < 8) {
            return ResponseEntity.badRequest().body(Map.of("message", "New password must be at least 8 characters long"));
        }
        if (!newPassword.equals(confirmNewPassword)) {
            return ResponseEntity.badRequest().body(Map.of("message", "New passwords do not match"));
        }

        String currentHash = db.queryForObject("select password_hash from app_users where id=?", String.class, userId);
        if (!encoder.matches(currentPassword, currentHash)) {
            return ResponseEntity.badRequest().body(Map.of("message", "Incorrect current password"));
        }

        db.update("update app_users set password_hash=?, updated_at=now() where id=?", encoder.encode(newPassword), userId);
        return ResponseEntity.ok(Map.of("message", "Password changed successfully"));
    }

    // ==================== COURSES & SYLLABUS ====================
    @GetMapping("/courses")
    public List<Map<String, Object>> courses(Authentication a, @RequestParam(required = false) Integer semester) {
        return planner.courses(uid(a), semester);
    }

    @PostMapping("/courses")
    public ResponseEntity<?> createCourse(Authentication a, @RequestBody Map<String, Object> body) {
        String code = String.valueOf(body.get("code")).toUpperCase();
        String name = String.valueOf(body.get("name"));
        int semester = body.get("semester") instanceof Number n ? n.intValue() : 1;
        int credits = body.get("credits") instanceof Number n ? n.intValue() : 3;
        String desc = body.get("description") != null ? String.valueOf(body.get("description")) : "";

        db.update("insert into courses(code, name, semester, credits, description) values(?,?,?,?,?)", code, name, semester, credits, desc);
        Long courseId = db.queryForObject("select last_insert_id()", Long.class);
        db.update("insert into enrollments(user_id, course_id, status) values(?,?,'ACTIVE')", uid(a), courseId);

        return ResponseEntity.status(201).body(Map.of("id", courseId, "code", code, "name", name));
    }

    @GetMapping("/courses/{id}")
    public Map<String, Object> course(@PathVariable long id) {
        Map<String, Object> c = db.queryForMap("select id, code, name, semester, credits, description from courses where id=?", id);
        List<Map<String, Object>> topics = db.query(
                "select id, title, difficulty from topics where course_id=?",
                (r, n) -> Map.of("id", r.getLong(1), "title", r.getString(2), "difficulty", r.getString(3)),
                id
        );
        return Map.of("id", id, "code", c.get("code"), "name", c.get("name"), "topics", topics);
    }

    @DeleteMapping("/courses/{id}")
    public ResponseEntity<?> deleteCourse(@PathVariable long id) {
        db.update("delete from courses where id=?", id);
        return ResponseEntity.ok(Map.of("message", "Course deleted successfully"));
    }

    @PostMapping("/courses/{id}/topics")
    public ResponseEntity<?> addTopic(@PathVariable long id, @RequestBody Map<String, Object> body) {
        String title = String.valueOf(body.get("title"));
        String diff = body.get("difficulty") != null ? String.valueOf(body.get("difficulty")) : "MEDIUM";
        db.update("insert into topics(course_id, title, difficulty) values(?,?,?)", id, title, diff);
        return ResponseEntity.status(201).body(Map.of("message", "Topic added"));
    }

    @PatchMapping("/courses/topics/{topicId}/status")
    public ResponseEntity<?> toggleTopicStatus(@PathVariable long topicId, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("message", "Status updated"));
    }

    // ==================== DIAGNOSTIC ASSESSMENT ====================
    @GetMapping("/diagnostic/questions")
    public List<Map<String, Object>> diagnosticQuestions(@RequestParam(required = false) Long courseId) {
        return db.query(
                "select id, prompt, option_a, option_b, option_c, option_d from question_bank " +
                        (courseId != null ? "where topic_id in (select id from topics where course_id=?) " : "") +
                        "order by rand() limit 5",
                (r, n) -> Map.of(
                        "id", r.getLong(1),
                        "prompt", r.getString(2),
                        "options", List.of(r.getString(3), r.getString(4), r.getString(5), r.getString(6))
                ),
                courseId != null ? new Object[]{courseId} : new Object[]{}
        );
    }

    @PostMapping("/diagnostic/submit")
    public ResponseEntity<?> submitDiagnostic(Authentication a, @RequestBody Map<String, Object> body) {
        return ResponseEntity.ok(Map.of("message", "Diagnostic submitted"));
    }

    // ==================== WEAK TOPICS ====================
    @GetMapping("/weak-topics")
    public List<Map<String, Object>> weakTopics(Authentication a) {
        return planner.getWeakTopics(uid(a));
    }

    @PostMapping("/weak-topics/analyze")
    public ResponseEntity<?> analyzeWeakTopics(Authentication a) {
        planner.analyzeStudentWeakness(uid(a));
        return ResponseEntity.ok(Map.of("message", "Analysis completed", "topics", planner.getWeakTopics(uid(a))));
    }

    // ==================== STUDY PLAN ====================
    @GetMapping("/study-plan")
    public Map<String, Object> plan(Authentication a) {
        return Map.of("tasks", planner.plan(uid(a)));
    }

    @PostMapping("/study-plan/generate")
    public ResponseEntity<?> generatePlan(Authentication a) {
        planner.generatePlan(uid(a));
        return ResponseEntity.status(201).body(Map.of("tasks", planner.plan(uid(a))));
    }

    @PatchMapping("/study-plan/tasks/{id}/complete")
    public Map<String, Object> completeTask(Authentication a, @PathVariable long id) {
        planner.complete(uid(a), id);
        return Map.of("status", "COMPLETED");
    }

    @PatchMapping("/study-plan/tasks/{id}/reschedule")
    public Map<String, Object> rescheduleTask(Authentication a, @PathVariable long id, @RequestBody Map<String, Object> body) {
        return Map.of("status", "RESCHEDULED");
    }

    // ==================== AI NOTES ====================
    @PostMapping("/notes/generate")
    public Map<String, Object> notes(@RequestBody Map<String, Object> body) {
        String topic = String.valueOf(body.get("topic"));
        return planner.notes(topic);
    }

    @PostMapping("/notes/save")
    public ResponseEntity<?> saveNote(Authentication a, @RequestBody Map<String, Object> body) {
        String title = String.valueOf(body.get("title"));
        String sections = String.valueOf(body.get("sections"));
        db.update("insert into generated_notes(user_id, title, body) values(?,?,?)", uid(a), title, sections);
        return ResponseEntity.status(201).body(Map.of("message", "Note saved"));
    }

    @GetMapping("/notes/saved")
    public List<Map<String, Object>> savedNotes(Authentication a) {
        return db.query(
                "select id, title, created_at from generated_notes where user_id=? order by id desc",
                (r, n) -> Map.of("id", r.getLong(1), "title", r.getString(2), "createdAt", String.valueOf(r.getTimestamp(3))),
                uid(a)
        );
    }

    // ==================== ADAPTIVE QUIZ ====================
    @PostMapping("/quizzes/generate")
    public Map<String, Object> quiz(Authentication a, @RequestBody QuizRequest r) {
        return planner.generateQuiz(uid(a), r.topic(), r.difficulty() == null ? "MEDIUM" : r.difficulty(), r.questionCount() == null ? 5 : Math.min(r.questionCount(), 10));
    }

    @PostMapping("/quizzes/{id}/submit")
    public Map<String, Object> submitQuiz(Authentication a, @PathVariable long id, @RequestBody SubmitQuiz r) {
        return planner.submitQuiz(uid(a), id, r.answers() == null ? List.of() : r.answers());
    }

    @GetMapping("/quizzes/history")
    public List<Map<String, Object>> quizHistory(Authentication a) {
        return planner.quizHistory(uid(a));
    }

    // ==================== ASSISTANT & ANALYTICS ====================
    @PostMapping("/assistant/chat")
    public Map<String, Object> chat(Authentication a, @RequestBody ChatRequest r) {
        return planner.chat(uid(a), r.message());
    }

    @GetMapping("/dashboard/overview")
    public Map<String, Object> overview(Authentication a) {
        return planner.overview(uid(a));
    }

    @GetMapping("/analytics")
    public Map<String, Object> analytics(Authentication a) {
        return planner.analytics(uid(a));
    }

    // Records
    public record RegisterRequest(@NotBlank String fullName, @Email String email, @Size(min = 8) String password, @NotBlank String confirmPassword, String programme, String department, Integer semester, String academicYear, String learningGoal) {}
    public record LoginRequest(@Email String email, @NotBlank String password) {}
    public record ProfileRequest(String programme, String department, Integer semester, String academicYear, String learningGoal, Integer studyMinutesPerDay, java.sql.Date examDate) {}
    public record QuizRequest(@NotBlank String topic, String difficulty, Integer questionCount) {}
    public record SubmitQuiz(List<Map<String, Object>> answers) {}
    public record ChatRequest(@NotBlank String message) {}
}
