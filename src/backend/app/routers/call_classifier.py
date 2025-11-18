from fastapi import APIRouter, HTTPException
import logging

from ..schemas.call_classification_schemas import (
    CallClassificationRequest,
    CallClassificationResponse
)
from ..services.call_classification_service import call_classification_service

logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/classify", response_model=CallClassificationResponse)
async def classify_call(request: CallClassificationRequest):
    """
    Classifica a categoria de uma transcrição de chamada.
    
    Categorias suportadas:
    - reclamacao_preco_conta_gas
    - ligacao_gas_unidade
    - emergencia
    - vazamento_gas
    - pagamento_conta
    - desconhecido (se não encaixar em nenhuma)
    """
    try:
        logger.info(f"Iniciando classificação para transcrição de {len(request.transcript)} caracteres")
        
        result = call_classification_service.classify_call(
            transcript=request.transcript,
            language=request.language
        )
        
        if "error" in result:
            raise HTTPException(
                status_code=500,
                detail=f"Erro na classificação: {result['error']}"
            )
        
        response = CallClassificationResponse(
            transcript=request.transcript,
            category=result["category"],
            confidence=result["confidence"],
            processing_time=result["processing_time"],
            evidence=result.get("evidence", []),
            detailed_scores=result.get("detailed_scores", {})  # Novo campo
        )
        
        logger.info(f"Classificação concluída: {result['category']} (confidence: {result['confidence']:.2f})")
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro inesperado na classificação: {str(e)}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")

@router.post("/batch-classify")
async def batch_classify_calls(transcripts: list[str], language: str = "pt"):
    """
    Classifica múltiplas transcrições de chamadas.
    """
    try:
        if len(transcripts) > 100:
            raise HTTPException(
                status_code=400,
                detail="Máximo de 100 transcrições por requisição"
            )
        
        logger.info(f"Iniciando classificação em lote para {len(transcripts)} transcrições")
        
        results = call_classification_service.batch_classify_calls(transcripts, language)
        
        total_processing_time = sum(result.get("processing_time", 0) for result in results)
        
        response = {
            "results": results,
            "total_transcripts": len(transcripts),
            "total_processing_time": total_processing_time,
            "average_processing_time": total_processing_time / len(transcripts) if transcripts else 0
        }
        
        logger.info(f"Classificação em lote concluída em {total_processing_time:.2f}s")
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro na classificação em lote: {str(e)}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")

@router.get("/categories")
async def get_supported_categories():
    """Retorna as categorias suportadas pela classificação"""
    return {
        "categories": [
            "reclamacao_preco_conta_gas",
            "ligacao_gas_unidade",
            "emergencia",
            "vazamento_gas",
            "pagamento_conta",
            "desconhecido"
        ],
        "description": "Categorias para classificação de chamadas de atendimento",
        "model_version": "1.0"
    }

@router.get("/health")
async def health_check():
    """
    Verifica se o serviço de classificação está funcionando.
    """
    try:
        # Testa com uma transcrição simples
        test_result = call_classification_service.classify_call("Este é um teste de classificação")
        
        return {
            "status": "healthy",
            "service": "call_classification",
            "model_loaded": call_classification_service.local_model is not None,
            "test_result": test_result
        }
        
    except Exception as e:
        logger.error(f"Health check falhou: {str(e)}")
        raise HTTPException(status_code=503, detail=f"Serviço indisponível: {str(e)}")