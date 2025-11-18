from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import JSONResponse
import logging

from ..schemas.sentiment_schemas import (
    SentimentAnalysisRequest, 
    BasicSentimentAnalysisResponse,
    SentimentAnalysisResponse,
    AdvancedSentimentRequest
)
from ..services.sentiment_service import sentiment_service
from ..services.advanced_sentiment_service import sentiment_service as advanced_service

logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/analyze", response_model=BasicSentimentAnalysisResponse)
async def analyze_sentiment(request: SentimentAnalysisRequest):
    """
    Analisa o sentimento de um texto (análise básica)
    """
    try:
        logger.info(f"Iniciando análise de sentimento para texto de {len(request.text)} caracteres")
        
        # Executa a análise de sentimento básica
        result = sentiment_service.analyze_sentiment(
            text=request.text,
            language=request.language
        )
        
        if "error" in result:
            raise HTTPException(
                status_code=500, 
                detail=f"Erro na análise de sentimento: {result['error']}"
            )
        
        response = BasicSentimentAnalysisResponse(
            text=request.text,
            sentiment_score=result["sentiment_score"],
            sentiment_label=result["sentiment_label"],
            confidence=result["confidence"],
            processing_time=result["processing_time"]
        )
        
        logger.info(f"Análise concluída: {result['sentiment_label']} (score: {result['sentiment_score']:.2f})")
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro inesperado na análise de sentimento: {str(e)}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")

@router.post("/analyze-advanced", response_model=SentimentAnalysisResponse)
async def analyze_sentiment_advanced(request: AdvancedSentimentRequest):
    """
    Análise avançada com contexto, emoções e insights de conversa
    
    Recursos:
    - Detecção de emoções granulares
    - Análise específica por speaker
    - Mapeamento de fluxo de conversa
    - Indicadores de qualidade de atendimento
    - Geração automática de insights
    """
    try:
        logger.info(f"Iniciando análise avançada para texto de {len(request.text)} caracteres")
        
        result = await advanced_service.analyze_text_advanced(
            text=request.text,
            analyze_speakers=request.analyze_speakers,
            detect_emotions=request.detect_emotions,
            context_analysis=request.context_analysis
        )
        
        logger.info(f"Análise avançada concluída em {result['processing_time']:.2f}s")
        return SentimentAnalysisResponse(**result)
        
    except Exception as e:
        logger.error(f"Erro na análise avançada: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro na análise avançada: {str(e)}")

@router.post("/analyze-call-transcript", response_model=SentimentAnalysisResponse)
async def analyze_call_transcript(request: AdvancedSentimentRequest):
    """
    Endpoint especializado para análise de transcrições de atendimento
    
    Habilita automaticamente todas as funcionalidades avançadas:
    - Análise de speakers (atendente vs cliente)
    - Fluxo de conversa com contexto
    - Métricas de qualidade de atendimento
    - Indicadores de satisfação do cliente
    """
    try:
        logger.info(f"Iniciando análise de transcrição de atendimento")
        
        # Para análise de ligações, sempre habilitar todas as funcionalidades
        result = await advanced_service.analyze_text_advanced(
            text=request.text,
            analyze_speakers=True,
            detect_emotions=True,
            context_analysis=True
        )
        
        logger.info(f"Análise de atendimento concluída: {result['overall_sentiment_label']}")
        return SentimentAnalysisResponse(**result)
        
    except Exception as e:
        logger.error(f"Erro na análise de transcrição: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro na análise de transcrição: {str(e)}")

@router.post("/batch-analyze")
async def batch_analyze_sentiment(texts: list[str], language: str = "pt"):
    """
    Analisa o sentimento de múltiplos textos
    """
    try:
        if len(texts) > 100:
            raise HTTPException(
                status_code=400,
                detail="Máximo de 100 textos por requisição"
            )
        
        logger.info(f"Iniciando análise de sentimento em lote para {len(texts)} textos")
        
        # Executa a análise em lote
        results = sentiment_service.batch_analyze_sentiment(texts, language)
        
        total_processing_time = sum(result.get("processing_time", 0) for result in results)
        
        response = {
            "results": results,
            "total_texts": len(texts),
            "total_processing_time": total_processing_time,
            "average_processing_time": total_processing_time / len(texts) if texts else 0
        }
        
        logger.info(f"Análise em lote concluída em {total_processing_time:.2f}s")
        
        return response
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erro na análise de sentimento em lote: {str(e)}")
        raise HTTPException(status_code=500, detail="Erro interno do servidor")

@router.get("/models")
async def get_available_models():
    """Get information about available sentiment analysis models"""
    return {
        "models": [
            {
                "name": "neuralmind/bert-base-portuguese-cased",
                "language": "Portuguese",
                "description": "BERT model trained on Portuguese text for sentiment analysis",
                "features": ["sentiment", "confidence_scoring"]
            },
            {
                "name": "advanced_analysis_engine",
                "language": "Portuguese", 
                "description": "Advanced analysis with emotions, context, and conversation insights",
                "features": ["sentiment", "emotions", "speaker_analysis", "context", "insights"]
            }
        ],
        "default_model": "neuralmind/bert-base-portuguese-cased",
        "advanced_model": "advanced_analysis_engine"
    }

@router.get("/emotions")
async def get_supported_emotions():
    """Get list of emotions that can be detected"""
    return {
        "supported_emotions": [
            "alegria", "tristeza", "raiva", "medo", "surpresa", "nojo",
            "satisfação", "frustração", "confusão", "gratidão", 
            "cordialidade", "impaciência", "profissionalismo"
        ],
        "emotion_categories": {
            "basic": ["alegria", "tristeza", "raiva", "medo", "surpresa", "nojo"],
            "service_context": ["satisfação", "frustração", "gratidão", "cordialidade", "profissionalismo"],
            "interaction": ["confusão", "impaciência"]
        }
    }

@router.get("/service-quality-indicators")
async def get_service_quality_indicators():
    """Get information about service quality metrics"""
    return {
        "indicators": {
            "profissionalismo_score": "Score baseado no uso de linguagem técnica e adequada",
            "resolução_efetiva": "Indica se o atendimento resultou em solução concreta",
            "cordialidade_score": "Nível de cordialidade mantido durante a conversa",
            "satisfação_cliente": "Sentimento geral do cliente ao final do atendimento"
        },
        "scoring": {
            "range": "0.0 a 1.0 para scores numéricos",
            "boolean": "true/false para indicadores binários", 
            "categorical": "positive/negative/neutral para satisfação"
        }
    }

@router.get("/health")
async def health_check():
    """
    Verifica se o serviço de análise de sentimento está funcionando
    """
    try:
        # Testa com um texto simples
        test_result = sentiment_service.analyze_sentiment("Este é um teste")
        
        return {
            "status": "healthy",
            "service": "sentiment_analysis",
            "model_loaded": sentiment_service.local_model is not None,
            "api_available": sentiment_service.huggingface_token is not None,
            "advanced_service": "available",
            "test_result": test_result
        }
        
    except Exception as e:
        logger.error(f"Health check falhou: {str(e)}")
        return JSONResponse(
            status_code=503,
            content={
                "status": "unhealthy",
                "service": "sentiment_analysis", 
                "error": str(e)
            }
        )
