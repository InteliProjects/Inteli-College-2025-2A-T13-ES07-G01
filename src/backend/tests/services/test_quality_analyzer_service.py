import pytest
# A importação agora busca o objeto 'quality_analyzer' e a classe 'TipoAvaliacao'
from backend.app.services.quality_analyzer import quality_analyzer, TipoAvaliacao

def test_quality_analyzer_can_be_called():
    """
    Testa se o método de análise do objeto quality_analyzer pode ser chamado.
    """
    # CORREÇÃO: Chamamos o método .analyze_call_quality() do objeto.
    resultado = quality_analyzer.analyze_call_quality("teste")
    assert resultado is not None