# Lumina — Personalized Study Planner

An end-to-end learning platform for B.Tech CSE (AI & ML) students. It combines a React dashboard, a Spring Boot API secured with JWT, MySQL persistence, and a FastAPI intelligence service. The system uses actual student quiz results to identify weak topics, produce a feasible study schedule, retrieve grounded notes, create adaptive quizzes, and update recommendations after each submission.

> **Data note:** `datasets/PersonalizedStudyPlanner_AIML_1000_Students.csv` is the project-provided AIML training source. Its records are used only for development-model training and evaluation. Generated records (if you run the supplied generator) are explicitly synthetic; they are not evidence of real-world accuracy.

## Architecture

```text
React + Vite (5173) ──JWT REST──> Spring Boot (8080) ──JPA──> MySQL (3306)
                                      │
                                      └──HTTP──> FastAPI ML/RAG service (8000)
                                                     ├── AIML performance CSV
                                                     └── SciQ Parquet questions
```

## Prerequisites

- Node.js 20+
- JDK 21 (JDK 17 also works)
- Maven 3.9+
- Python 3.10–3.12
- MySQL Server 8 / MySQL Workbench

## Start locally (Windows PowerShell)

1. Create the database and user in MySQL Workbench:

```sql
CREATE DATABASE study_planner CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'studyplanner'@'localhost' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON study_planner.* TO 'studyplanner'@'localhost';
FLUSH PRIVILEGES;
```

2. Configure and run the AI service (from `ml-service`):

```powershell
Copy-Item .env.example .env
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python scripts/train_model.py
uvicorn app.main:app --reload --port 8000
```

3. Configure and run the backend (from `backend`):

```powershell
Copy-Item .env.example .env
mvn spring-boot:run
```

4. Configure and run the frontend (from `frontend`):

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. Register an account, complete the profile, take a diagnostic quiz, then view weak topics and generate a plan. Flyway automatically creates the schema and seeds the course catalogue.

## API overview

| Area | Endpoint |
|---|---|
| Health | `GET /api/v1/health` |
| Auth | `POST /api/v1/auth/register`, `POST /api/v1/auth/login` |
| Dashboard | `GET /api/v1/dashboard/overview` |
| Catalogue | `GET /api/v1/courses`, `GET /api/v1/courses/{id}` |
| Profile | `GET/PUT /api/v1/profile` |
| Quiz | `POST /api/v1/quizzes/generate`, `POST /api/v1/quizzes/{id}/submit` |
| Study plan | `GET /api/v1/study-plan`, `POST /api/v1/study-plan/generate` |
| Notes/chat | `POST /api/v1/notes/generate`, `POST /api/v1/assistant/chat` |
| ML | `GET /health`, `POST /weak-topics/predict`, `POST /notes/retrieve` on port 8000 |

## Dataset provenance and model notes

`ml-service/scripts/train_model.py` uses a group-aware split by `student_id`, preventing the same student leaking into train and test. It trains an interpretable logistic-regression baseline from prior attempt volume, practice volume, and available study hours. Current correct/incorrect counts and accuracy are intentionally excluded from the trained feature set because they can directly define the contemporaneous weakness label in the supplied CSV. Metrics are emitted at training time in `ml-service/artifacts/evaluation.json`; none are pre-claimed in this README. The FastAPI service gracefully uses a transparent rules fallback when no model exists.

SciQ is read for question content only. It is not presented as a course-aligned assessment unless an explicit topic match exists. The application never claims that retrieved material or generated notes are official university content.

## Tests

```powershell
# ML
cd ml-service; pytest
# API (requires test MySQL configuration)
cd ..\backend; mvn test
# UI
cd ..\frontend; npm run test
```

## Security

Passwords are BCrypt hashes, JWTs are required for all student-owned resources, and controllers resolve the authenticated user rather than accepting a student id from the browser. Keep production secrets in a proper secret manager and enable HTTPS before deployment.
