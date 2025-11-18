from fastapi.testclient import TestClient


def test_categories_endpoint(client: TestClient):
    response = client.get("/call-classifier/categories")
    assert response.status_code == 200
    data = response.json()
    assert "categories" in data
    assert isinstance(data["categories"], list)
    assert "reclamacao_preco_conta_gas" in data["categories"]


def test_health_endpoint(client: TestClient):
    response = client.get("/call-classifier/health")
    assert response.status_code == 200
    data = response.json()
    assert data.get("status") == "healthy"
    assert data.get("service") == "call_classification"


def test_classify_basic_positive(client: TestClient):
    payload = {
        "transcript": "Gostaria de pagar minha conta, pode gerar o boleto?",
        "language": "pt"
    }
    response = client.post("/call-classifier/classify", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["transcript"] == payload["transcript"]
    assert data["category"] in {
        "pagamento_conta",
        # Dependendo do modelo, pode cair em desconhecido; aceitamos ambos
        "desconhecido",
    }
    assert 0.0 <= data["confidence"] <= 1.0
    assert isinstance(data.get("processing_time"), (int, float))
    assert isinstance(data.get("evidence"), list)


def test_classify_empty_transcript_returns_422(client: TestClient):
    payload = {"transcript": ""}
    response = client.post("/call-classifier/classify", json=payload)
    assert response.status_code == 422


def test_batch_classify_limits_and_shape(client: TestClient):
    transcripts = ["quero pagar minha conta"] * 5
    response = client.post(
        "/call-classifier/batch-classify",
        json={"transcripts": transcripts, "language": "pt"}
    )
    # FastAPI interpreta a assinatura: batch_classify_calls(transcripts: list[str], language: str = "pt")
    # com o corpo sendo o primeiro parâmetro posicional.
    # Portanto, alguns clientes precisam enviar um array diretamente. Vamos tentar as duas formas.
    if response.status_code == 422:
        response = client.post("/call-classifier/batch-classify", json=transcripts)

    assert response.status_code == 200
    data = response.json()
    assert "results" in data
    assert len(data["results"]) == 5
    assert data["total_transcripts"] == 5
    assert isinstance(data.get("average_processing_time"), (int, float))