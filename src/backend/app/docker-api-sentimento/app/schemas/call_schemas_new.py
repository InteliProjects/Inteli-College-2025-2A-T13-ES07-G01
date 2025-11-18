from pydantic import BaseModel, validator
from datetime import datetime
from typing import Optional, Dict, Any

class SentimentAnalysisRequest(BaseModel):
    """Schema para requisição de análise de sentimento"""
    text: str
    language: str = "pt"  # português por padrão
    
    @validator('text')
    def text_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('O texto não pode estar vazio')
        return v.strip()

class SentimentAnalysisResponse(BaseModel):
    """Schema para resposta de análise de sentimento"""
    text: str
    sentiment_score: float  # -1 a 1
    sentiment_label: str   # positive, negative, neutral
    confidence: float      # 0 a 1
    processing_time: float # tempo em segundos

class CallCreate(BaseModel):
    """Schema para criação de análise de ligação"""
    customer_id: str
    agent_id: str
    transcript: str
    duration: int  # em segundos
    customer_satisfaction_score: Optional[float] = None
    
    @validator('transcript')
    def transcript_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('A transcrição não pode estar vazia')
        return v.strip()

class CallResponse(BaseModel):
    """Schema para resposta básica de ligação"""
    id: int
    customer_id: str
    agent_id: str
    transcript: str
    duration: int
    customer_satisfaction_score: Optional[float] = None
    sentiment_score: Optional[float] = None
    sentiment_label: Optional[str] = None
    quality_score: Optional[float] = None
    created_at: datetime

    class Config:
        from_attributes = True

class CallAnalysisResponse(BaseModel):
    """Schema para resposta completa de análise de ligação"""
    id: int
    customer_id: str
    agent_id: str
    transcript: str
    duration: int
    customer_satisfaction_score: Optional[float] = None
    sentiment_score: float
    sentiment_label: str
    quality_score: float
    created_at: datetime
    analysis_details: Dict[str, Any]

    class Config:
        from_attributes = True