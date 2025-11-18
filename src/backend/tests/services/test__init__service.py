import pytest
import importlib

# CORREÇÃO: O caminho da importação agora começa com 'backend.app.'
from backend.app.services import (
    sentiment_service,
    SentimentAnalysisService,
    quality_analyzer,
    CallQualityAnalyzer,
    call_classification_service,
    CallClassificationService
)

def test_import_services_module():
    """Verifica se o módulo services pode ser importado sem erros"""
    try:
        # CORREÇÃO: O caminho do módulo foi atualizado aqui também.
        importlib.import_module("backend.app.services")
    except Exception as e:
        # CORREÇÃO: A mensagem de erro agora reflete o caminho correto.
        pytest.fail(f"Falha ao importar backend.app.services: {e}")

def test_services_are_imported():
    """Garante que todos os objetos definidos no __all__ estão presentes e corretos"""
    assert sentiment_service is not None, "sentiment_service não foi importado corretamente"
    assert SentimentAnalysisService is not None, "SentimentAnalysisService não foi importado corretamente"
    assert quality_analyzer is not None, "quality_analyzer não foi importado corretamente"
    assert CallQualityAnalyzer is not None, "CallQualityAnalyzer não foi importado corretamente"
    assert call_classification_service is not None, "call_classification_service não foi importado corretamente"
    assert CallClassificationService is not None, "CallClassificationService não foi importado corretamente"

def test_services_are_correct_types():
    """Valida que os serviços importados são instâncias ou classes corretas"""
    # Verifica se os serviços principais são instâncias
    assert isinstance(sentiment_service, SentimentAnalysisService), (
        "sentiment_service deve ser instância de SentimentAnalysisService"
    )
    assert isinstance(quality_analyzer, CallQualityAnalyzer), (
        "quality_analyzer deve ser instância de CallQualityAnalyzer"
    )
    assert isinstance(call_classification_service, CallClassificationService), (
        "call_classification_service deve ser instância de CallClassificationService"
    )

def test_services_all_attribute():
    """Confirma se o __all__ contém exatamente os elementos esperados"""
    # CORREÇÃO: O caminho do módulo foi atualizado aqui também.
    import backend.app.services as services_module
    expected_all = [
        "sentiment_service",
        "SentimentAnalysisService",
        "quality_analyzer",
        "CallQualityAnalyzer",
        "call_classification_service",
        "CallClassificationService",
    ]
    assert hasattr(services_module, "__all__"), "__all__ não está definido no módulo services"
    assert set(services_module.__all__) == set(expected_all), (
        f"__all__ não corresponde ao esperado. Encontrado: {services_module.__all__}"
    )
