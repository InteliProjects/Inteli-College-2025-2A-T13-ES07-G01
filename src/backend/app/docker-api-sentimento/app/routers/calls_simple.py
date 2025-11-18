from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.call_model import CallRecord
from ..schemas.call_schemas import CallCreate, CallResponse, CallAnalysisResponse
from ..services.sentiment_service import SentimentAnalysisService
from ..services.quality_analyzer import CallQualityAnalyzer

router = APIRouter()

@router.post("/analyze", response_model=CallAnalysisResponse)
async def analyze_call(call_data: CallCreate, db: Session = Depends(get_db)):
    """
    Analisa uma ligação completa - sentimento e qualidade.
    """
    try:
        # Análise de sentimento
        sentiment_service = SentimentAnalysisService()
        sentiment_result = await sentiment_service.analyze_text(call_data.transcript)
        
        # Análise de qualidade
        quality_analyzer = CallQualityAnalyzer()
        quality_result = quality_analyzer.analyze_call_quality(
            transcript=call_data.transcript,
            duration=call_data.duration,
            customer_satisfaction_score=call_data.customer_satisfaction_score
        )
        
        # Criar entrada no banco de dados
        db_call = CallRecord(
            customer_id=call_data.customer_id,
            agent_id=call_data.agent_id,
            transcript=call_data.transcript,
            duration=call_data.duration,
            customer_satisfaction_score=call_data.customer_satisfaction_score,
            sentiment_score=sentiment_result.score,
            sentiment_label=sentiment_result.label,
            quality_score=quality_result["overall_score"]
        )
        
        db.add(db_call)
        db.commit()
        db.refresh(db_call)
        
        # Criar resposta
        analysis_response = CallAnalysisResponse(
            id=db_call.id,
            customer_id=db_call.customer_id,
            agent_id=db_call.agent_id,
            transcript=db_call.transcript,
            duration=db_call.duration,
            customer_satisfaction_score=db_call.customer_satisfaction_score,
            sentiment_score=sentiment_result.score,
            sentiment_label=sentiment_result.label,
            quality_score=quality_result["overall_score"],
            created_at=db_call.created_at,
            analysis_details={
                "sentiment": {
                    "label": sentiment_result.label,
                    "score": sentiment_result.score,
                    "confidence": sentiment_result.confidence
                },
                "quality": quality_result
            }
        )
        
        return analysis_response
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Erro na análise da ligação: {str(e)}"
        )

@router.get("/{call_id}/analysis", response_model=CallAnalysisResponse)
async def get_call_analysis(call_id: int, db: Session = Depends(get_db)):
    """
    Busca análise de uma ligação específica.
    """
    db_call = db.query(CallRecord).filter(CallRecord.id == call_id).first()
    
    if not db_call:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Ligação não encontrada"
        )
    
    analysis_response = CallAnalysisResponse(
        id=db_call.id,
        customer_id=db_call.customer_id,
        agent_id=db_call.agent_id,
        transcript=db_call.transcript,
        duration=db_call.duration,
        customer_satisfaction_score=db_call.customer_satisfaction_score,
        sentiment_score=db_call.sentiment_score,
        sentiment_label=db_call.sentiment_label,
        quality_score=db_call.quality_score,
        created_at=db_call.created_at,
        analysis_details={
            "sentiment": {
                "label": db_call.sentiment_label,
                "score": db_call.sentiment_score,
                "confidence": 0.95  # Mock confidence
            },
            "quality": {
                "overall_score": db_call.quality_score,
                "metrics": {
                    "response_time": "Good",
                    "resolution_quality": "Excellent",
                    "professionalism": "Very Good"
                }
            }
        }
    )
    
    return analysis_response