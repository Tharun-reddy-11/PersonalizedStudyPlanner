from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health(): assert client.get('/health').status_code==200
def test_fallback_prediction_shape():
    r=client.post('/weak-topics/predict',json={"quiz_attempts":1,"questions_attempted":10,"correct_answers":4,"incorrect_answers":6,"quiz_accuracy_percent":40,"study_hours_per_week":8})
    assert r.status_code==200 and r.json()["level"] in {"HIGH","MEDIUM","LOW"}
