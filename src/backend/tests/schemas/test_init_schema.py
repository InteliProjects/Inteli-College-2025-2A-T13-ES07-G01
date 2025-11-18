import pytest

# CORREÇÃO: Importamos o módulo 'schemas' inteiro para poder testá-lo.
from backend.app import schemas

def test_import_schemas():
    """
    Verifica se os principais schemas estão expostos
    corretamente pelo __init__.py do módulo schemas.
    """
    # Agora, o objeto 'schemas' existe e podemos verificar seus atributos.
    assert hasattr(schemas, "SentimentAnalysisRequest"), "SentimentAnalysisRequest não encontrado em schemas"
    assert hasattr(schemas, "SentimentAnalysisResponse"), "SentimentAnalysisResponse não encontrado em schemas"
    assert hasattr(schemas, "CallClassificationRequest"), "CallClassificationRequest não encontrado em schemas"
    assert hasattr(schemas, "CallClassificationResponse"), "CallClassificationResponse não encontrado em schemas"

    # Opcional: verifica se os imports não são None
    assert schemas.SentimentAnalysisRequest is not None
    assert schemas.SentimentAnalysisResponse is not None
    assert schemas.CallClassificationRequest is not None
    assert schemas.CallClassificationResponse is not None
