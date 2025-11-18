import pytest
from unittest.mock import patch, MagicMock
from fastapi.testclient import TestClient
from app.routers import quality

client = TestClient(quality.router)

@pytest.fixture
def mock_quality_analyzer():
    with patch("app.routers.quality.CallQualityAnalyzer") as MockAnalyzer:
        mock_instance = MockAnalyzer.return_value
        # Mock do retorno do método analyze_call_quality
        mock_instance.analyze_call_quality.return_value = {
            "overall_quality_score": 85.0,
            "score_detalhado": {"criterio1": 10},
            "falhas_graves": [],
            "tem_falha_grave": False,
            "analise_por_criterio": {"criterio1": {"conforme": True}},
            "diagnostico_resolucao": "OK",
            "processing_time": 0.5,
            "metadata": {}
        }
        yield mock_instance

def test_router_import():
    # Testa se o router existe
    assert hasattr(quality, "router")

def test_analyze_call_quality_endpoint(mock_quality_analyzer):
    response = client.post("/analyze", json={"transcript": "Teste de ligação"})
    assert response.status_code == 200
    data = response.json()
    assert data["overall_quality_score"] == 85.0
    assert "score_detalhado" in data
    assert "analise_por_criterio" in data

def test_metrics_endpoint():
    response = client.get("/metrics")
    assert response.status_code == 200
    data = response.json()
    assert data["implementacao"]["criterios_total"] == 22

def test_health_check_endpoint(mock_quality_analyzer):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert "criterios_carregados" in data

def test_criterios_endpoint(mock_quality_analyzer):
    # Mock dos critérios
    mock_quality_analyzer.criterios_comgas = {
        "criterio1": {
            "peso": 10,
            "tipo": MagicMock(value="NC"),
            "descricao": "Teste critério"
        }
    }

    response = client.get("/criterios")
    assert response.status_code == 200
    data = response.json()
    assert "criterios" in data
    assert "estatisticas" in data
    assert "tipos" in data
    assert data["estatisticas"]["total_criterios"] == 1

def test_test_endpoint():
    test_data = {
        "transcript": "Teste de transcrição completo",
        "duration": 300,
        "customer_satisfaction_score": 8.5
    }

    response = client.post("/test", json=test_data)
    assert response.status_code == 200
    data = response.json()
    assert "sistema_funcionando" in data
    assert data["sistema_funcionando"] == True

def test_analyze_with_optional_params(mock_quality_analyzer):
    response = client.post("/analyze", json={
        "transcript": "Teste",
        "duration": 120,
        "customer_satisfaction_score": 9.0
    })
    assert response.status_code == 200
    assert response.json()["overall_quality_score"] == 85.0
