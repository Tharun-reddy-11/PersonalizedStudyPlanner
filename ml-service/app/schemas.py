from pydantic import BaseModel, Field

class WeakTopicRequest(BaseModel):
    quiz_attempts: int = Field(ge=0)
    questions_attempted: int = Field(ge=0)
    correct_answers: int = Field(ge=0)
    incorrect_answers: int = Field(ge=0)
    quiz_accuracy_percent: float = Field(ge=0, le=100)
    study_hours_per_week: float = Field(ge=0, le=168)

class NoteRequest(BaseModel):
    topic: str = Field(min_length=2, max_length=180)
    limit: int = Field(default=4, ge=1, le=8)

class ChatRequest(BaseModel):
    message: str = Field(min_length=2, max_length=1200)
    student_id: int | None = None
