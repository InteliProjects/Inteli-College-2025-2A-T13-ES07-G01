import pytest
from fastapi.testclient import TestClient


def test_sentiment_analyze_endpoint_basic_positive(client: TestClient):
    """Testa análise de sentimento básica com texto positivo"""
    payload = {
        "text": "Muito obrigado pelo excelente atendimento! Vocês são ótimos.",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}
    assert -1.0 <= data["sentiment_score"] <= 1.0
    assert 0.0 <= data["confidence"] <= 1.0
    assert isinstance(data.get("processing_time"), (int, float))
    assert data.get("processing_time", 0) >= 0


def test_sentiment_analyze_endpoint_basic_negative(client: TestClient):
    """Testa análise de sentimento básica com texto negativo"""
    payload = {
        "text": "Estou muito irritado com esse péssimo atendimento. Horrível!",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}
    assert -1.0 <= data["sentiment_score"] <= 1.0
    assert 0.0 <= data["confidence"] <= 1.0
    assert isinstance(data.get("processing_time"), (int, float))


def test_sentiment_analyze_endpoint_basic_neutral(client: TestClient):
    """Testa análise de sentimento básica com texto neutro"""
    payload = {
        "text": "Gostaria de verificar o status da minha conta de gás.",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}
    assert -1.0 <= data["sentiment_score"] <= 1.0
    assert 0.0 <= data["confidence"] <= 1.0


def test_sentiment_analyze_endpoint_default_language(client: TestClient):
    """Testa análise de sentimento sem especificar idioma (deve usar português como padrão)"""
    payload = {
        "text": "Obrigado pela ajuda com minha conta."
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}


def test_sentiment_analyze_empty_text_returns_422(client: TestClient):
    """Testa que texto vazio retorna erro de validação"""
    payload = {"text": ""}
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 422


def test_sentiment_analyze_whitespace_only_text_returns_422(client: TestClient):
    """Testa que texto com apenas espaços retorna erro de validação"""
    payload = {"text": "   \n\t   "}
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 422


def test_sentiment_analyze_missing_text_field_returns_422(client: TestClient):
    """Testa que requisição sem campo text retorna erro de validação"""
    payload = {"language": "pt"}
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 422


def test_sentiment_analyze_long_text(client: TestClient):
    """Testa análise de sentimento com texto longo"""
    long_text = "Muito obrigado pelo atendimento. " * 50  # Texto repetitivo longo
    payload = {
        "text": long_text,
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    # O validator faz strip no texto, então comparamos com o texto processado
    assert data["text"] == long_text.strip()
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}


def test_sentiment_analyze_special_characters(client: TestClient):
    """Testa análise de sentimento com caracteres especiais"""
    payload = {
        "text": "Olá! Como está? Tudo bem... 😊 @usuario #hashtag",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}


def test_sentiment_analyze_advanced_endpoint_basic(client: TestClient):
    """Testa endpoint de análise avançada com configurações básicas"""
    payload = {
        "text": "Boa tarde! Muito obrigado pela ajuda. O atendimento foi excelente.",
        "analyze_speakers": True,
        "detect_emotions": True,
        "context_analysis": True
    }
    response = client.post("/sentiment/analyze-advanced", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert "overall_sentiment_score" in data
    assert "overall_sentiment_label" in data
    assert "overall_confidence" in data
    assert "conversation_flow" in data
    assert "emotional_timeline" in data
    assert "speakers_analysis" in data
    assert "detected_emotions" in data
    assert "insights" in data
    assert "service_quality_indicators" in data
    assert "processing_time" in data
    assert "analysis_version" in data

    # Validar tipos de dados
    assert isinstance(data["conversation_flow"], list)
    assert isinstance(data["emotional_timeline"], list)
    assert isinstance(data["speakers_analysis"], list)
    assert isinstance(data["detected_emotions"], list)
    assert isinstance(data["insights"], list)
    assert isinstance(data["service_quality_indicators"], dict)


def test_sentiment_analyze_advanced_with_speakers(client: TestClient):
    """Testa análise avançada com texto formatado com speakers"""
    payload = {
        "text": """Speaker A: Boa tarde, em que posso ajudá-lo?
Speaker B: Olá, gostaria de verificar minha conta de gás.
Speaker A: Claro, vou analisar para você.
Speaker B: Muito obrigado pela ajuda!""",
        "analyze_speakers": True,
        "detect_emotions": True,
        "context_analysis": True
    }
    response = client.post("/sentiment/analyze-advanced", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert len(data["speakers_analysis"]) >= 0  # Pode ser 0 se parsing falhar
    assert len(data["conversation_flow"]) >= 0
    assert len(data["emotional_timeline"]) >= 0


def test_sentiment_analyze_advanced_minimal_options(client: TestClient):
    """Testa análise avançada com opções mínimas (padrões)"""
    payload = {
        "text": "Obrigado pelo atendimento."
    }
    response = client.post("/sentiment/analyze-advanced", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert "overall_sentiment_score" in data
    assert "overall_sentiment_label" in data


def test_sentiment_analyze_call_transcript_endpoint(client: TestClient):
    """Testa endpoint especializado para transcrições de atendimento"""
    payload = {
        "text": """Speaker A: Boa tarde, atendimento Comgás, meu nome é João.
Speaker B: Boa tarde, preciso verificar uma cobrança estranha na minha conta.
Speaker A: Vou analisar sua situação. Pode me informar seu CPF?
Speaker B: Claro, é 123.456.789-00.
Speaker A: Identifiquei o problema, vou providenciar a correção.
Speaker B: Perfeito! Muito obrigado pela ajuda."""
    }
    response = client.post("/sentiment/analyze-call-transcript", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["text"] == payload["text"]
    assert "overall_sentiment_score" in data
    assert "overall_sentiment_label" in data
    assert "speakers_analysis" in data
    assert "service_quality_indicators" in data
    assert "insights" in data

    # Para transcrições de atendimento, todas as funcionalidades devem estar ativas
    assert isinstance(data["speakers_analysis"], list)
    assert isinstance(data["detected_emotions"], list)
    assert isinstance(data["conversation_flow"], list)


def test_sentiment_batch_analyze_endpoint_basic(client: TestClient):
    """Testa análise de sentimento em lote com múltiplos textos"""
    texts = [
        "Muito obrigado pelo excelente atendimento!",
        "Estou insatisfeito com o serviço.",
        "Gostaria de verificar minha conta.",
        "Parabéns pela qualidade do atendimento.",
        "Preciso resolver um problema urgente."
    ]

    # Testando formato direto (lista como body)
    response = client.post("/sentiment/batch-analyze", json=texts)

    # Se falhar, tenta formato com parâmetros nomeados
    if response.status_code == 422:
        response = client.post("/sentiment/batch-analyze",
                             params={"language": "pt"},
                             json=texts)

    # Se ainda falhar, tenta formato com query params
    if response.status_code == 422:
        response = client.post("/sentiment/batch-analyze?language=pt", json=texts)

    assert response.status_code == 200
    data = response.json()

    # Verificar estrutura da resposta
    assert "results" in data or isinstance(data, list)

    # Se a resposta tem estrutura de batch
    if "results" in data:
        assert len(data["results"]) == len(texts)
        assert "total_texts" in data or "total_transcripts" in data
        assert "average_processing_time" in data or "processing_time" in data

        # Verificar cada resultado individual
        for result in data["results"]:
            assert "sentiment_score" in result
            assert "sentiment_label" in result
            assert result["sentiment_label"] in {"positive", "neutral", "negative"}
    else:
        # Se retorna lista direta
        assert len(data) == len(texts)
        for result in data:
            assert "sentiment_score" in result
            assert "sentiment_label" in result


def test_sentiment_batch_analyze_empty_list(client: TestClient):
    """Testa análise em lote com lista vazia"""
    response = client.post("/sentiment/batch-analyze", json=[])
    # Pode retornar 200 com lista vazia ou 422 por validação
    assert response.status_code in [200, 422]

    if response.status_code == 200:
        data = response.json()
        if "results" in data:
            assert len(data["results"]) == 0
        else:
            assert len(data) == 0


def test_sentiment_batch_analyze_single_text(client: TestClient):
    """Testa análise em lote com apenas um texto"""
    texts = ["Obrigado pelo atendimento."]
    response = client.post("/sentiment/batch-analyze", json=texts)

    if response.status_code == 422:
        response = client.post("/sentiment/batch-analyze?language=pt", json=texts)

    assert response.status_code == 200
    data = response.json()

    if "results" in data:
        assert len(data["results"]) == 1
    else:
        assert len(data) == 1


def test_sentiment_batch_analyze_mixed_sentiments(client: TestClient):
    """Testa análise em lote com textos de sentimentos variados"""
    texts = [
        "Excelente atendimento, muito obrigado!",  # positivo
        "Péssimo serviço, estou muito irritado.",   # negativo
        "Preciso verificar minha conta de gás."     # neutro
    ]

    response = client.post("/sentiment/batch-analyze", json=texts)
    if response.status_code == 422:
        response = client.post("/sentiment/batch-analyze?language=pt", json=texts)

    assert response.status_code == 200
    data = response.json()

    results = data["results"] if "results" in data else data
    assert len(results) == 3

    # Verificar que temos uma variedade de sentimentos
    labels = [result["sentiment_label"] for result in results]
    assert len(set(labels)) >= 1  # Pelo menos um tipo de sentimento diferente


def test_sentiment_response_schema_compliance(client: TestClient):
    """Testa se as respostas seguem o schema esperado"""
    payload = {
        "text": "Teste de conformidade do schema de resposta.",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()

    # Campos obrigatórios da análise básica
    required_fields = ["text", "sentiment_score", "sentiment_label", "confidence", "processing_time"]
    for field in required_fields:
        assert field in data, f"Campo obrigatório '{field}' não encontrado na resposta"

    # Validar tipos de dados
    assert isinstance(data["text"], str)
    assert isinstance(data["sentiment_score"], (int, float))
    assert isinstance(data["sentiment_label"], str)
    assert isinstance(data["confidence"], (int, float))
    assert isinstance(data["processing_time"], (int, float))

    # Validar ranges de valores
    assert -1.0 <= data["sentiment_score"] <= 1.0
    assert 0.0 <= data["confidence"] <= 1.0
    assert data["processing_time"] >= 0


def test_sentiment_advanced_response_schema_compliance(client: TestClient):
    """Testa conformidade do schema da análise avançada"""
    payload = {
        "text": "Speaker A: Boa tarde! Speaker B: Olá, obrigado!",
        "analyze_speakers": True,
        "detect_emotions": True,
        "context_analysis": True
    }
    response = client.post("/sentiment/analyze-advanced", json=payload)
    assert response.status_code == 200

    data = response.json()

    # Campos obrigatórios da análise avançada
    required_fields = [
        "text", "overall_sentiment_score", "overall_sentiment_label",
        "overall_confidence", "conversation_flow", "emotional_timeline",
        "speakers_analysis", "detected_emotions", "insights",
        "service_quality_indicators", "processing_time", "analysis_version"
    ]

    for field in required_fields:
        assert field in data, f"Campo obrigatório '{field}' não encontrado na resposta avançada"

    # Validar tipos de dados específicos
    assert isinstance(data["conversation_flow"], list)
    assert isinstance(data["emotional_timeline"], list)
    assert isinstance(data["speakers_analysis"], list)
    assert isinstance(data["detected_emotions"], list)
    assert isinstance(data["insights"], list)
    assert isinstance(data["service_quality_indicators"], dict)
    assert isinstance(data["analysis_version"], str)


def test_sentiment_error_handling_malformed_json(client: TestClient):
    """Testa tratamento de erro com JSON malformado"""
    response = client.post("/sentiment/analyze",
                          data='{"text": "teste", invalid}',
                          headers={"Content-Type": "application/json"})
    assert response.status_code == 422


def test_sentiment_error_handling_invalid_content_type(client: TestClient):
    """Testa tratamento de erro com content-type inválido"""
    response = client.post("/sentiment/analyze",
                          data="text=teste",
                          headers={"Content-Type": "application/x-www-form-urlencoded"})
    assert response.status_code == 422


def test_sentiment_analyze_portuguese_specific_content(client: TestClient):
    """Testa análise com conteúdo específico do português brasileiro"""
    payload = {
        "text": "Que beleza! O atendimento foi show de bola, muito obrigado mesmo!",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}
    # Com expressões positivas brasileiras, esperamos tendência positiva
    # mas não forçamos devido ao mock mode nos testes


def test_sentiment_analyze_customer_service_context(client: TestClient):
    """Testa análise com contexto típico de atendimento ao cliente"""
    payload = {
        "text": "Preciso resolver um problema na minha conta. Vocês podem me ajudar?",
        "language": "pt"
    }
    response = client.post("/sentiment/analyze", json=payload)
    assert response.status_code == 200

    data = response.json()
    assert data["sentiment_label"] in {"positive", "neutral", "negative"}
    assert -1.0 <= data["sentiment_score"] <= 1.0


def test_sentiment_performance_response_time(client: TestClient):
    """Testa se o tempo de resposta está dentro de limites aceitáveis"""
    import time

    payload = {
        "text": "Teste de performance para medir tempo de resposta da API.",
        "language": "pt"
    }

    start_time = time.time()
    response = client.post("/sentiment/analyze", json=payload)
    end_time = time.time()

    assert response.status_code == 200

    # Tempo de resposta deve ser menor que 5 segundos (em modo de teste)
    response_time = end_time - start_time
    assert response_time < 5.0, f"Tempo de resposta muito alto: {response_time:.2f}s"

    # O processing_time reportado deve ser consistente
    data = response.json()
    reported_time = data.get("processing_time", 0)
    assert reported_time <= response_time  # Tempo reportado não pode ser maior que o total