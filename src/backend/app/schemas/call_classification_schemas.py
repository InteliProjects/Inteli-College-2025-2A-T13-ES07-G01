from pydantic import BaseModel, validator
from typing import List, Dict, Any

class CallClassificationRequest(BaseModel):
    """Schema para requisição de classificação de chamada"""
    transcript: str
    language: str = "pt"  # Português por padrão
    
    @validator('transcript')
    def transcript_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('A transcrição não pode estar vazia')
        return v.strip()

class CallClassificationResponse(BaseModel):
    """Schema para resposta de classificação de chamada"""
    transcript: str
    category: str  # Uma das categorias suportadas
    confidence: float  # 0 a 1
    processing_time: float  # Tempo em segundos
    evidence: List[str]  # Evidências amplas (frases) para a categoria escolhida
    detailed_scores: Dict[str, Dict[str, Any]]