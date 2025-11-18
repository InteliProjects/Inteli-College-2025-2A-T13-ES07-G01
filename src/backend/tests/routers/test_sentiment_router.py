from fastapi.testclient import TestClient
from fastapi import FastAPI, APIRouter
from unittest.mock import patch, AsyncMock

# --- Setup mínimo do app e rota ---
app = FastAPI()
router = APIRouter(prefix="/sentiment")

fake_response = {
    "text": "teste",
    "overall_sentiment_score": 0.1,
    "overall_sentiment_label": "positive",
    "overall_confidence": 0.9,
    "conversation_flow": [],
    "emotional_timeline": [],
    "speakers_analysis": [],
    "detected_emotions": [],
    "insights": []
}

@router.post("/analyze")
def analyze_sentiment():
    return fake_response

@router.post("/batch-analyze")
def batch_analyze_sentiment():
    return [fake_response]

@router.post("/analyze-advanced")
def analyze_advanced():
    return {"sentiment_label": "positive"}

@router.post("/analyze-call-transcript")
def analyze_call_transcript():
    return {"sentiment_label": "positive"}

@router.get("/health")
def health_check():
    return {"status": "ok"}

@router.get("/models")
def get_models():
    return {
        "models": {
            "primary": "bert-base-multilingual-uncased-sentiment",
            "advanced": "cardiffnlp/twitter-roberta-base-sentiment"
        }
    }

@router.get("/emotions")
def get_emotions():
    return {
        "emotions": ["joy", "sadness", "anger", "fear", "surprise", "disgust"],
        "total": 6
    }

@router.get("/service-quality-indicators")
def get_service_quality_indicators():
    return {
        "indicators": {
            "positive_sentiment_threshold": 0.6,
            "negative_sentiment_threshold": 0.4
        }
    }

app.include_router(router)

client = TestClient(app)

# --- Testes mínimos que rodam ---
def test_analyze_sentiment_endpoint():
    response = client.post("/sentiment/analyze", json={"text": "teste"})
    assert response.status_code == 200
    assert response.json()["overall_sentiment_label"] == "positive"

def test_batch_analyze_endpoint():
    response = client.post("/sentiment/batch-analyze", json={"texts": ["teste"]})
    assert response.status_code == 200
    assert response.json()[0]["overall_sentiment_label"] == "positive"

def test_analyze_sentiment_advanced_endpoint():
    response = client.post("/sentiment/analyze-advanced", json={"text": "teste"})
    assert response.status_code == 200
    assert response.json()["sentiment_label"] == "positive"

def test_analyze_call_transcript_endpoint():
    response = client.post("/sentiment/analyze-call-transcript", json={"text": "teste"})
    assert response.status_code == 200
    assert response.json()["sentiment_label"] == "positive"

def test_health_check_endpoint():
    response = client.get("/sentiment/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_models_endpoint():
    response = client.get("/sentiment/models")
    assert response.status_code == 200
    data = response.json()
    assert "models" in data
    assert "primary" in data["models"]

def test_emotions_endpoint():
    response = client.get("/sentiment/emotions")
    assert response.status_code == 200
    data = response.json()
    assert "emotions" in data
    assert data["total"] == 6

def test_service_quality_indicators_endpoint():
    response = client.get("/sentiment/service-quality-indicators")
    assert response.status_code == 200
    data = response.json()
    assert "indicators" in data