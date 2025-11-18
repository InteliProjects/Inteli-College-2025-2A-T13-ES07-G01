from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging

from .routers import sentiment, call_classifier, quality

# Configuração de logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Inicializa a aplicação FastAPI
app = FastAPI(
    title="Comgás - API de Análise de Sentimento, Classificação e Qualidade de Chamadas",
    description="API completa para análise de conversas telefônicas. Inclui: Análise de Sentimento, Classificação de Chamadas e Análise de Qualidade com 14/22 critérios do Formulário N1 da Comgás.",
    version="2.0.0"
)

# Configuração de CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(sentiment.router, prefix="/sentiment", tags=["sentiment"])
app.include_router(call_classifier.router, prefix="/call-classifier", tags=["call-classifier"])
app.include_router(quality.router, prefix="/quality", tags=["quality"])

# Rota raiz
@app.get("/")
async def root():
    return {
        "message": "API de Análise de Sentimento, Classificação e Qualidade de Chamadas da Comgás",
        "version": "2.0.0",
        "docs": "/docs",
        "endpoints": {
            "sentiment": "/sentiment",
            "classification": "/call-classifier",
            "quality": "/quality"
        },
        "new_features": {
            "quality_analysis": "14/22 critérios Comgás implementados",
            "ncg_detection": "Detecta violações graves (indução, dados)",
            "advanced_sentiment": "Análise emocional avançada"
        }
    }

# Health check geral
@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "API funcionando corretamente"}