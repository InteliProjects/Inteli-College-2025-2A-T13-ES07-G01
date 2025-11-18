import pytest
from backend.app.services.call_classification_service import CallClassificationService

@pytest.fixture
def service():
    """Instancia do serviço para os testes"""
    return CallClassificationService()

def test_classify_call_keywords(service):
    """
    Testa classificação baseada em palavras-chave (fallback)
    """
    transcript = "Minha conta de gás veio com valor muito alto e estou querendo reclamar."
    
    result = service.classify_call(transcript)
    
    assert isinstance(result, dict)
    assert result["category"] == "reclamacao_preco_conta_gas"
    assert result["confidence"] > 0.0
    assert "reclamar" in result["evidence"] or "alto" in result["evidence"]
    assert "detailed_scores" in result

def test_classify_call_no_keywords(service):
    """
    Testa cenário onde não existem palavras-chave na transcrição
    """
    transcript = "Texto completamente aleatório sem relação com categorias conhecidas."

    result = service.classify_call(transcript)

    assert result["category"] == "desconhecido"
    assert result["confidence"] == 0.0
    assert result["evidence"] == []
    assert isinstance(result["detailed_scores"], dict)

def test_batch_classify_calls(service):
    """
    Testa classificação em lote
    """
    transcripts = [
        "Minha conta está muito cara, quero reclamar.",
        "Preciso pagar a fatura em atraso.",
        "Socorro! Tem vazamento de gás na minha casa!"
    ]
    
    results = service.batch_classify_calls(transcripts)
    
    assert len(results) == 3
    assert results[0]["category"] == "reclamacao_preco_conta_gas"
    assert results[1]["category"] == "pagamento_conta"
    assert results[2]["category"] == "vazamento_gas"

def test_classify_call_with_mocked_model(monkeypatch, service):
    """
    Testa a classificação simulando o uso do modelo Hugging Face com monkeypatch
    """
    def fake_model(input_text, candidate_labels, multi_label=False):
        return {
            "labels": candidate_labels,
            "scores": [0.1, 0.2, 0.7, 0.05, 0.05, 0.02]
        }

    service.local_model = fake_model  # Simula modelo carregado
    
    transcript = "Socorro! Vazamento de gás urgente!"
    result = service.classify_call(transcript)
    
    assert result["category"] == "emergencia"
    assert result["confidence"] == 0.7
    assert "detailed_scores" in result
