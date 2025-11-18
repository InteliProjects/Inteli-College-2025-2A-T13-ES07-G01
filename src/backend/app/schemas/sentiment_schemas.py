from pydantic import BaseModel, validator
from datetime import datetime
from typing import Optional, Dict, Any, List

class SentimentAnalysisRequest(BaseModel):
    """Schema para requisição de análise de sentimento básica"""
    text: str
    language: str = "pt"
    
    @validator('text')
    def text_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('O texto não pode estar vazio')
        return v.strip()

class AdvancedSentimentRequest(BaseModel):
    """Schema para requisição de análise de sentimento avançada"""
    text: str
    analyze_speakers: bool = True
    detect_emotions: bool = True
    context_analysis: bool = True
    
    @validator('text')
    def text_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('O texto não pode estar vazio')
        return v.strip()

class EmotionScore(BaseModel):
    """Score de emoção específica"""
    emotion: str
    score: float
    confidence: float
    evidence: List[str] = []

class SpeakerAnalysis(BaseModel):
    """Análise por speaker"""
    speaker: str
    sentiment_score: float
    sentiment_label: str
    emotions: List[EmotionScore]
    key_phrases: List[str]
    interaction_quality: str

class ConversationInsight(BaseModel):
    """Insights da conversa"""
    insight_type: str
    description: str
    relevance_score: float
    evidence: List[str]

class BasicSentimentAnalysisResponse(BaseModel):
    """Resposta básica da análise de sentimento"""
    text: str
    sentiment_score: float
    sentiment_label: str
    confidence: float
    processing_time: Optional[float] = None

class SentimentAnalysisResponse(BaseModel):
    """Resposta expandida da análise"""
    # Análise geral
    text: str
    overall_sentiment_score: float
    overall_sentiment_label: str
    overall_confidence: float
    
    # Análise por contexto
    conversation_flow: List[Dict[str, Any]]
    emotional_timeline: List[Dict[str, Any]]
    
    # Análise por speaker
    speakers_analysis: List[SpeakerAnalysis]
    
    # Emoções granulares gerais
    detected_emotions: List[EmotionScore]
    
    # Insights automáticos
    insights: List[ConversationInsight]
    
    # Classificação de atendimento
    service_quality_indicators: Dict[str, Any] = {}
    
    # Métricas técnicas
    processing_time: Optional[float] = None
    analysis_version: str = "2.0"
