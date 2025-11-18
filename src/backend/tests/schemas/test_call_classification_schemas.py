import pytest
from backend.app.schemas.call_classification_schemas import CallClassificationRequest, CallClassificationResponse
from backend.app.schemas.sentiment_schemas import SentimentAnalysisRequest, SentimentAnalysisResponse

# -----------------------
# Testes CallClassification
# -----------------------

def test_call_classification_request_valid():
    """Testa se uma requisição de classificação de chamada válida é criada."""
    req = CallClassificationRequest(transcript="Esta é uma chamada de teste")
    assert req.transcript == "Esta é uma chamada de teste"
    assert req.language == "pt"

def test_call_classification_request_empty_transcript():
    """Testa se uma requisição com transcrição vazia levanta um erro."""
    with pytest.raises(ValueError) as exc_info:
        CallClassificationRequest(transcript="   ")
    assert "A transcrição não pode estar vazia" in str(exc_info.value)

def test_call_classification_response_valid():
    """Testa se uma resposta de classificação de chamada válida é criada."""
    response_data = {
        "transcript": "Esta é uma chamada de teste",
        "category": "Suporte",
        "confidence": 0.95,
        "processing_time": 1.23,
        "evidence": ["frase 1", "frase 2"],
        "detailed_scores": {"Suporte": {"score": 0.95, "reason": "boa evidência"}}
    }
    resp = CallClassificationResponse(**response_data)
    assert resp.transcript == response_data["transcript"]
    assert resp.category == "Suporte"
    assert resp.confidence == 0.95

# -----------------------
# Testes SentimentAnalysis
# -----------------------

def test_sentiment_request_valid():
    """Testa se uma requisição de análise de sentimento válida é criada."""
    req = SentimentAnalysisRequest(text="Esse produto é ótimo")
    assert req.text == "Esse produto é ótimo"

def test_sentiment_request_empty_text():
    """Testa se uma requisição com texto vazio levanta um erro."""
    with pytest.raises(ValueError):
        SentimentAnalysisRequest(text="  ")

def test_sentiment_response_valid():
    """Testa se uma resposta de análise de sentimento válida é criada com todos os campos."""
    # CORREÇÃO: Fornecidos todos os campos exigidos pelo schema SentimentAnalysisResponse,
    # com base na mensagem de erro "Field required".
    response_data = {
        "text": "Esse produto é ótimo",
        "overall_sentiment_score": 0.9,
        "overall_sentiment_label": "positive",
        "overall_confidence": 0.92,
        "conversation_flow": [],
        "emotional_timeline": [],
        "speakers_analysis": [],
        "detected_emotions": [],
        "insights": []
    }
    # Esta linha agora deve passar, pois todos os dados necessários estão presentes.
    resp = SentimentAnalysisResponse(**response_data)

    # CORREÇÃO: Os asserts foram atualizados para verificar os campos corretos do schema.
    assert resp.text == "Esse produto é ótimo"
    assert resp.overall_sentiment_label == "positive"
    assert resp.overall_confidence == 0.92
