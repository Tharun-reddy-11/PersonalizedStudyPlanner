# Dataset inventory and handling

The original files are preserved exactly under `datasets/`.

| Source | Format | Appropriate use in this project |
|---|---|---|
| `PersonalizedStudyPlanner_AIML_1000_Students.csv` | CSV | Weak-topic baseline features and labelled development evaluation. |
| `SciQ/data/*.parquet` | Parquet | Candidate science question content; requires course/topic validation before presenting as an AIML assessment. |
| `skill_builder_data_corrected_collapsed.csv` | CSV | Generic educational interaction-analysis experiments, not an AIML course grade source. |
| `student/student-mat.csv`, `student-por.csv` | Semicolon CSV | General student-performance research exploration; not topic-level AIML labels. |
| `KT1/*.csv` | CSV | Knowledge-tracing interaction logs; optional future sequential-model research. |

The implemented baseline uses only the AIML CSV because it exposes `student_id`, topic, attempts, correct/incorrect answers, accuracy, study hours, and `weakness_level`. The training script validates its expected schema before fitting. No synthetic records are silently mixed into its metrics.

To extend the knowledge base, add approved, properly licensed course material with source metadata to the FastAPI retrieval collection. Do not upload private student material without authorization.
