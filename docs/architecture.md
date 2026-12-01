# Design decisions

The application intentionally separates deterministic academic rules from predictions:

- **Prerequisites and task scheduling** are explicit database/rule-based behaviour.
- **Weak-topic classification** is a trained baseline when a valid model artifact is present; the UI labels the source and explanation.
- **Notes and assistant answers** are retrieval-first. They cite the local topic source and return a setup-safe fallback rather than inventing an LLM result.

All dashboard metrics originate from persisted study tasks and quiz sessions. New students are offered a diagnostic quiz rather than a fabricated weakness profile.
