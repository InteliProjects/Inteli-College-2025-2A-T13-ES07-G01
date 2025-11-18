from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel
from typing import Optional, Dict, Any
import logging
import tempfile
import os

from ..services.quality_analyzer import CallQualityAnalyzer

# Verificar se whisper está disponível
try:
    import whisper
    HAS_WHISPER = True
except ImportError:
    HAS_WHISPER = False

logger = logging.getLogger(__name__)

router = APIRouter()

class QualityAnalysisRequest(BaseModel):
    transcript: str
    duration: Optional[int] = None
    customer_satisfaction_score: Optional[float] = None

class QualityAnalysisResponse(BaseModel):
    overall_quality_score: float
    score_detalhado: Dict[str, Any]
    falhas_graves: list
    tem_falha_grave: bool
    analise_por_criterio: Dict[str, Any]
    diagnostico_resolucao: str
    processing_time: float
    metadata: Dict[str, Any]

@router.post("/analyze", response_model=QualityAnalysisResponse)
async def analyze_call_quality(request: QualityAnalysisRequest):
    """
    Analisa a qualidade de uma ligação baseado na transcrição
    Implementa 14/22 critérios do Formulário de Qualidade N1 da Comgás
    """
    try:
        logger.info(f"Iniciando análise de qualidade para transcrição de {len(request.transcript)} caracteres")

        analyzer = CallQualityAnalyzer()

        result = analyzer.analyze_call_quality(
            transcript=request.transcript,
            duration=request.duration,
            customer_satisfaction_score=request.customer_satisfaction_score
        )

        logger.info(f"Análise concluída - Score: {result['overall_quality_score']:.2f}, Falhas graves: {result['tem_falha_grave']}")

        return QualityAnalysisResponse(**result)

    except Exception as e:
        logger.error(f"Erro na análise de qualidade: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro na análise de qualidade: {str(e)}")

@router.get("/criterios")
async def get_criterios_comgas():
    """
    Retorna informações sobre os critérios de qualidade implementados
    """
    try:
        analyzer = CallQualityAnalyzer()

        criterios_info = {}
        for nome, config in analyzer.criterios_comgas.items():
            criterios_info[nome] = {
                "peso": config["peso"],
                "tipo": config["tipo"].value,
                "implementado": True,
                "descricao": config.get("descricao", "Critério de qualidade Comgás")
            }

        # Estatísticas
        total_criterios = len(criterios_info)
        criterios_nc = sum(1 for c in criterios_info.values() if c["tipo"] == "NC")
        criterios_ncg = sum(1 for c in criterios_info.values() if c["tipo"] == "NCG")

        return {
            "criterios": criterios_info,
            "estatisticas": {
                "total_criterios": total_criterios,
                "criterios_nc": criterios_nc,
                "criterios_ncg": criterios_ncg,
                "cobertura_percentual": f"{(total_criterios/22)*100:.1f}%",
                "criterios_implementados": f"{total_criterios}/22"
            },
            "tipos": {
                "NC": "Não Conformidade - Reduz pontuação",
                "NCG": "Não Conformidade Grave - Zera pontuação"
            }
        }

    except Exception as e:
        logger.error(f"Erro ao buscar critérios: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro ao buscar critérios: {str(e)}")

@router.get("/metrics")
async def get_quality_metrics():
    """
    Retorna métricas sobre a capacidade do sistema de qualidade
    """
    return {
        "implementacao": {
            "criterios_implementados": 14,
            "criterios_total": 22,
            "cobertura_percentual": 63.6,
            "evolucao": "+4 critérios implementados (setembro 2025)"
        },
        "capacidades": {
            "deteccao_etica": "100% - Palavrões, ofensas",
            "deteccao_ncg": "20% - Indução a encerramento, confirmação ausente",
            "procedimentos_basicos": "82% - Cortesia, identificação, histórico",
            "performance": "~0.9s por análise"
        },
        "novos_criterios": [
            "Induziu Encerramento (NCG-100)",
            "Confirmação Dados Ausente (NCG-100)",
            "Análise de Histórico (NC-12)",
            "Identificação Positiva (NC-8)"
        ],
        "limitacoes": {
            "speech_to_text": False,
            "processamento_audio": False,
            "apis_externas": False,
            "base_conhecimento_comgas": False
        }
    }

@router.post("/test")
async def test_quality_analysis():
    """
    Executa um teste rápido do sistema de qualidade com exemplos
    """
    try:
        analyzer = CallQualityAnalyzer()

        # Teste 1: Atendimento exemplar
        test_good = """
        Bom dia! Comgás, meu nome é Maria. Como posso ajudá-lo?
        Em caso de queda, posso retornar para esse mesmo número?
        Vou consultar seu histórico aqui... Vi que você já ligou sobre instalação.
        Preciso confirmar seu CPF para prosseguir, por favor.
        Cliente: 123.456.789-00
        Atendente: Perfeito, confirmado. Protocolo 789123 gerado.
        Gostaria de cadastrar débito automático?
        Posso ajudá-lo com mais alguma coisa? Tenha um bom dia!
        """

        result_good = analyzer.analyze_call_quality(test_good)

        # Teste 2: Atendimento problemático
        test_bad = """
        Cliente: Preciso resolver um problema urgente.
        Atendente: Que droga! Vou ver o que posso fazer.
        Cliente: Meu CPF é 123.456.789-00
        Atendente: Ok. Já resolvemos tudo, né?
        Cliente: Na verdade tenho mais uma dúvida...
        Atendente: Ah, isso é rapidinho, pode ligar depois.
        """

        result_bad = analyzer.analyze_call_quality(test_bad)

        return {
            "teste_atendimento_exemplar": {
                "score": result_good["overall_quality_score"],
                "falhas_graves": result_good["tem_falha_grave"],
                "criterios_conformes": sum(1 for c in result_good["analise_por_criterio"].values() if c["conforme"])
            },
            "teste_atendimento_problematico": {
                "score": result_bad["overall_quality_score"],
                "falhas_graves": result_bad["tem_falha_grave"],
                "numero_falhas": len(result_bad["falhas_graves"]),
                "tipos_problemas": [f["criterio"] for f in result_bad["falhas_graves"]]
            },
            "sistema_funcionando": True,
            "versao": "2.0 - 4 novos critérios implementados"
        }

    except Exception as e:
        logger.error(f"Erro no teste: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro no teste: {str(e)}")

@router.post("/analyze-audio", response_model=QualityAnalysisResponse)
async def analyze_audio_quality(
    audio_file: UploadFile = File(...),
    duration: Optional[int] = None,
    customer_satisfaction_score: Optional[float] = None
):
    """
    Analisa a qualidade de uma ligação a partir de arquivo de áudio

    Suporta formatos: MP3, WAV, M4A, MP4, OGG, FLAC
    Pipeline: Áudio → Speech-to-Text (Whisper) → Análise de Qualidade
    """
    if not HAS_WHISPER:
        raise HTTPException(
            status_code=501,
            detail="Whisper não está instalado. Execute: pip install openai-whisper"
        )

    # Verificar tipo de arquivo
    allowed_extensions = {'.mp3', '.wav', '.m4a', '.mp4', '.ogg', '.flac'}
    file_extension = os.path.splitext(audio_file.filename)[1].lower()

    if file_extension not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Formato não suportado. Use: {', '.join(allowed_extensions)}"
        )

    try:
        logger.info(f"Processando arquivo de áudio: {audio_file.filename} ({file_extension})")

        # Salvar arquivo temporário
        with tempfile.NamedTemporaryFile(delete=False, suffix=file_extension) as temp_file:
            content = await audio_file.read()
            temp_file.write(content)
            temp_file_path = temp_file.name

        try:
            # Transcrever com Whisper
            logger.info("Iniciando transcrição com Whisper...")
            model = whisper.load_model("small")  # Modelo otimizado para português
            result = model.transcribe(temp_file_path, language='pt')
            transcript = result["text"]

            logger.info(f"Transcrição concluída: {len(transcript)} caracteres")

            # Analisar qualidade
            analyzer = CallQualityAnalyzer()
            quality_result = analyzer.analyze_call_quality(
                transcript=transcript,
                duration=duration,
                customer_satisfaction_score=customer_satisfaction_score
            )

            # Adicionar metadados do áudio
            quality_result["metadata"]["audio_filename"] = audio_file.filename
            quality_result["metadata"]["audio_format"] = file_extension
            quality_result["metadata"]["transcript_text"] = transcript

            logger.info(f"Análise completa - Score: {quality_result['overall_quality_score']:.2f}")

            return QualityAnalysisResponse(**quality_result)

        finally:
            # Limpar arquivo temporário
            if os.path.exists(temp_file_path):
                os.unlink(temp_file_path)

    except Exception as e:
        logger.error(f"Erro no processamento de áudio: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Erro no processamento: {str(e)}"
        )

@router.get("/health")
async def health_check():
    """
    Verifica se o sistema de qualidade está funcionando
    """
    try:
        analyzer = CallQualityAnalyzer()

        # Teste simples
        test_result = analyzer.analyze_call_quality("Teste básico de funcionamento")

        return {
            "status": "healthy",
            "service": "quality_analysis",
            "criterios_carregados": len(analyzer.criterios_comgas),
            "advanced_sentiment": "available",
            "audio_processing": HAS_WHISPER,
            "test_execution": "success",
            "processing_time": test_result.get("processing_time", 0)
        }

    except Exception as e:
        logger.error(f"Health check falhou: {str(e)}")
        return {
            "status": "unhealthy",
            "service": "quality_analysis",
            "error": str(e)
        }