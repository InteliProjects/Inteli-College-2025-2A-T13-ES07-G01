import pytest
# CORREÇÃO: Adicionada a importação de 'patch' para mockar o carregamento do modelo.
from unittest.mock import patch
from backend.app.services.sentiment_service import SentimentAnalysisService

@pytest.fixture
def service():
    """
    Cria uma instância do serviço para cada teste.
    Usa um 'patch' para desativar o carregamento do modelo real de ML,
    garantindo que o teste seja rápido, previsível e use a lógica de fallback.
    """
    with patch.object(SentimentAnalysisService, "_load_local_model", return_value=None):
        yield SentimentAnalysisService()

# Testes
def test_positive_sentiment(service):
    """Testa a análise de sentimento para um texto positivo."""
    result = service.analyze_sentiment("Muito obrigado, estou feliz!")
    assert result["sentiment_label"] == "positive"

def test_negative_sentiment(service):
    """Testa a análise de sentimento para um texto negativo."""
    result = service.analyze_sentiment("O produto é péssimo e horrível")
    assert result["sentiment_label"] == "negative"

def test_neutral_sentiment(service):
    """
    Testa a análise de sentimento para um texto neutro.
    Com o mock aplicado, este teste agora validará a lógica do método '_analyze_mock'.
    """
    # O teste agora vai passar, pois a lógica mockada para textos neutros
    # (sem palavras-chave positivas ou negativas) retorna 'neutral' corretamente.
    result = service.analyze_sentiment("O produto chegou")
    assert result["sentiment_label"] == "neutral"

