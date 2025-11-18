import pytest
from pydantic import ValidationError
from datetime import datetime

# CORREÇÃO DEFINITIVA:
# As importações foram atualizadas para incluir todos os novos schemas
# e para buscar cada um de seu arquivo de origem correto.

# Schemas de sentimento vêm de sentiment_schemas.py
from backend.app.schemas.sentiment_schemas import (
    SentimentAnalysisRequest,
    AdvancedSentimentRequest,
    SentimentAnalysisResponse,
    EmotionScore,
    SpeakerAnalysis,
    ConversationInsight
)
# Schemas de chamada (Call) vêm de call_classification_schemas.py
from backend.app.schemas.call_classification_schemas import (
    CallClassificationRequest,
    CallClassificationResponse
)


# --- Testes para Schemas de Sentimento ---

def test_sentiment_analysis_request_validation():
    """Testa a criação válida e a validação de texto vazio para SentimentAnalysisRequest."""
    # Válido
    req = SentimentAnalysisRequest(text="  texto válido  ")
    assert req.text == "texto válido"
    # Inválido
    with pytest.raises(ValidationError, match="O texto não pode estar vazio"):
        SentimentAnalysisRequest(text="   ")

def test_advanced_sentiment_request_creation():
    """Testa a criação válida de um AdvancedSentimentRequest."""
    req = AdvancedSentimentRequest(
        text="Analisar este texto avançado",
        analyze_speakers=False
    )
    assert req.analyze_speakers is False
    assert req.detect_emotions is True  # Verifica o valor padrão

def test_sentiment_analysis_response_creation():
    """Testa a criação válida de um SentimentAnalysisResponse complexo."""
    # Dados de teste que correspondem à nova estrutura complexa do schema
    data = {
        "text": "A conversa foi boa, mas o problema não foi resolvido.",
        "overall_sentiment_score": 0.2,
        "overall_sentiment_label": "neutral",
        "overall_confidence": 0.88,
        "conversation_flow": [{"time": 0, "speaker": "A", "sentiment": 0.9}],
        "emotional_timeline": [{"time": 5, "emotion": "satisfação", "score": 0.8}],
        "speakers_analysis": [
            {
                "speaker": "Cliente",
                "sentiment_score": -0.5,
                "sentiment_label": "negative",
                "emotions": [],
                "key_phrases": ["problema não resolvido"],
                "interaction_quality": "regular"
            }
        ],
        "detected_emotions": [
            {"emotion": "frustração", "score": 0.7, "confidence": 0.9, "evidence": ["não foi resolvido"]}
        ],
        "insights": [
            {"insight_type": "problema_nao_resolvido", "description": "O problema principal do cliente não foi solucionado.", "relevance_score": 0.95, "evidence": []}
        ]
    }
    resp = SentimentAnalysisResponse(**data)
    assert resp.overall_sentiment_label == "neutral"
    assert len(resp.speakers_analysis) == 1
    assert resp.speakers_analysis[0].speaker == "Cliente"


# --- Testes para Schemas de Classificação de Chamada ---

def test_call_classification_request_validation():
    """Testa a criação válida e a validação de transcrição vazia para CallClassificationRequest."""
    # Válido
    req = CallClassificationRequest(transcript="Preciso de ajuda com a minha fatura.")
    assert req.transcript == "Preciso de ajuda com a minha fatura."
    # Inválido
    with pytest.raises(ValidationError, match="A transcrição não pode estar vazia"):
        CallClassificationRequest(transcript="   ")

def test_call_classification_response_creation():
    """Testa a criação válida de um CallClassificationResponse."""
    data = {
        "transcript": "A fatura veio errada.",
        "category": "faturamento",
        "confidence": 0.95,
        "processing_time": 0.5,
        "evidence": ["fatura veio errada"],
        "detailed_scores": {"faturamento": {"score": 0.95}}
    }
    resp = CallClassificationResponse(**data)
    assert resp.category == "faturamento"
    assert resp.confidence == 0.95

