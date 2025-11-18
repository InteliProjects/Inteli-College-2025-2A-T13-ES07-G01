import pytest
from unittest.mock import patch, MagicMock
# CORREÇÃO: O caminho da importação agora começa com 'backend.'
from backend.app.services.advanced_sentiment_service import AdvancedSentimentAnalysisService

@pytest.fixture
def service():
    """
    Instância do serviço para testes.
    Usa mock do método _load_models para evitar download de modelos reais.
    """
    with patch.object(AdvancedSentimentAnalysisService, "_load_models", return_value=None):
        return AdvancedSentimentAnalysisService()

def test_parse_speakers(service):
    """
    Testa se o método _parse_speakers extrai corretamente os speakers e seus conteúdos.
    """
    text = "Speaker A: Olá, boa tarde\nSpeaker B: Boa tarde, tudo bem?"
    result = service._parse_speakers(text)

    assert len(result) == 2
    assert result[0]['speaker'] == 'Speaker A'
    assert result[0]['content'] == 'Olá, boa tarde'
    assert result[1]['speaker'] == 'Speaker B'
    assert result[1]['content'] == 'Boa tarde, tudo bem?'

@pytest.mark.asyncio
async def test_analyze_overall_sentiment(service):
    """
    Testa se a análise geral de sentimento funciona usando mock do modelo HuggingFace.
    """
    mock_pipeline = MagicMock()
    mock_pipeline.return_value = [
        {"label": "POSITIVE", "score": 0.95},
        {"label": "NEGATIVE", "score": 0.05},
    ]

    service.models['sentiment'] = mock_pipeline

    text = "Estou muito feliz com o atendimento!"
    result = await service._analyze_overall_sentiment(text)

    assert result['label'] == 'positive'
    assert result['score'] > 0
    assert 0 <= result['confidence'] <= 1

@pytest.mark.asyncio
async def test_analyze_text_advanced(service):
    """
    Testa o fluxo completo de analyze_text_advanced usando mocks.
    """
    # Mock do método interno _analyze_overall_sentiment
    with patch.object(service, "_analyze_overall_sentiment", return_value={
        "score": 0.8,
        "label": "positive",
        "confidence": 0.9
    }):
        text = "Speaker A: Boa tarde\nSpeaker B: Estou com um problema no meu gás"
        result = await service.analyze_text_advanced(text)

    # Estrutura básica do retorno
    assert isinstance(result, dict)
    assert "overall_sentiment_score" in result
    assert "overall_sentiment_label" in result
    assert "speakers_analysis" in result
    assert result["overall_sentiment_label"] == "positive"

def test_detect_emotions_for_text(service):
    """
    Testa detecção simples de emoções por palavras-chave.
    """
    text = "Muito obrigado pelo atendimento, boa tarde!"
    emotions = service._detect_emotions_for_text(text)

    assert any(e['emotion'] == 'gratidão' for e in emotions)
    assert any(e['emotion'] == 'cordialidade' for e in emotions)

def test_generate_fallback_analysis(service):
    """
    Testa se o método de fallback retorna estrutura mínima quando ocorre erro.
    """
    text = "Teste de fallback"
    result = service._generate_fallback_analysis(text, processing_time=0.1)

    assert result["overall_sentiment_label"] == "neutral"
    assert "insights" in result
    assert result["analysis_version"].endswith("fallback")
