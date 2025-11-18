import json
import re
import time
import logging
from typing import Dict, List, Any, Optional
from datetime import datetime
from enum import Enum

# Importa logging e validação personalizados
try:
    from ..utils.logging_config import quality_logger
    from ..utils.validators import validate_call_request, QualityAnalysisValidator
except ImportError:
    # Fallback para desenvolvimento/testes
    class MockLogger:
        def log_analysis_start(self, *args, **kwargs):
            return f"test_analysis_{time.time()}"
        def log_analysis_complete(self, *args, **kwargs):
            pass
        def log_analysis_error(self, *args, **kwargs):
            pass
        def log_ncg_violation(self, *args, **kwargs):
            pass
        def log_validation_error(self, *args, **kwargs):
            pass
    
    quality_logger = MockLogger()
    validate_call_request = None
    QualityAnalysisValidator = None

logger = logging.getLogger(__name__)

class TipoAvaliacao(Enum):
    """Tipos de avaliação conforme formulário Comgás"""
    NC = "NC"  # Não Conformidade
    NCG = "NCG"  # Não Conformidade Grave
    DIAGNOSTICO = "Diagnóstico"

class CallQualityAnalyzer:
    """
    Analisador de qualidade de atendimento seguindo critérios oficiais da Comgás
    Baseado no Formulário de Qualidade N1.xlsx
    """

    def __init__(self):
        # Importa os evaluators
        from .quality_evaluators import QualityEvaluators
        self.evaluators = QualityEvaluators(self)

        # Critérios oficiais da Comgás com pesos exatos do formulário
        self.criterios_comgas = {
            # 1. Abertura/Encerramento e pausa
            "abertura_contato": {
                "peso": 5,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "prontidao_atendimento": {"peso": 5, "descricao": "Atendeu o cliente prontamente de acordo com as regras estabelecidas em até 5 segundos"},
                    "comgas_mais_inicio": {"peso": 5, "descricao": "Iniciou o atendimento através do Comgás Mais"},
                    "identificacao_comgas": {"peso": 5, "descricao": "Realizou abertura do contato se identificando como Comgás"},
                    "fraseologia_callback": {"peso": 5, "descricao": "Utilizou fraseologia sobre callback em caso de queda"}
                }
            },
            "procedimento_espera": {
                "peso": 5,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "sinalizacao_ausencia": {"peso": 5, "descricao": "Sinalizou cliente sobre ausência, sem uso indevido do mute"},
                    "retorno_1_minuto": {"peso": 5, "descricao": "Retornou a cada 1 minuto para posicionar o cliente"}
                }
            },
            "encerramento_contato": {
                "peso": 2,
                "tipo": TipoAvaliacao.NC,
                "descricao": "Encerrou corretamente colocando-se à disposição do cliente"
            },

            # 2. Condução do Atendimento
            "confirmacao_dados_desnecessaria": {
                "peso": 5,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "solicitou_nome_completo": {"peso": 5, "descricao": "Solicitou ou confirmou nome completo (cliente sitiado)"},
                    "confirmacao_endereco_incorreta": {"peso": 5, "descricao": "Solicitou confirmação do endereço ao invés de verbalizar"},
                    "solicitou_cpf_codigo": {"peso": 8, "descricao": "Solicitou CPF ou código de usuário"}
                }
            },
            "cordialidade": {
                "peso": 8,
                "tipo": TipoAvaliacao.NC,
                "descricao": "Tratou cliente de forma educada e gentil, usando 'por favor', 'obrigado', etc."
            },
            "dialogo": {
                "peso": 8,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "linguagem_correta": {"peso": 8, "descricao": "Conversou sem gírias, vícios de linguagem ou gerundismo"},
                    "escuta_ativa": {"peso": 8, "descricao": "Interagiu ouvindo atentamente, sem interrupções desnecessárias"},
                    "sondagem_efetiva": {"peso": 8, "descricao": "Realizou sondagem para entender o pedido"},
                    "prolongamento_desnecessario": {"peso": 8, "descricao": "Prolongou atendimento sem necessidade", "negativo": True}
                }
            },

            # 3. Processos e Procedimentos
            "identificacao_positiva": {
                "peso": 8,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "criou_pessoa_contato": {"peso": 8, "descricao": "Criou pessoa de contato quando necessário"},
                    "validou_email": {"peso": 8, "descricao": "Inseriu ou validou e-mail do cliente"},
                    "validou_telefone": {"peso": 8, "descricao": "Inseriu ou validou telefone do cliente"},
                    "descreveu_contato_st": {"peso": 8, "descricao": "Descreveu telefone/e-mail na ST de atualização"},
                    "validou_rg": {"peso": 8, "descricao": "Inseriu ou validou RG (se cliente não tinha cadastrado)"}
                }
            },
            "analise_historico": {
                "peso": 12,
                "tipo": TipoAvaliacao.NC,
                "descricao": "Analisou histórico de contato interpretando corretamente a necessidade"
            },
            "abertura_sts": {
                "peso": 13,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "categorizacao_correta": {"peso": 13, "descricao": "Selecionou tipo de ST e categorizou corretamente"},
                    "informou_protocolo": {"peso": 13, "descricao": "Enviou e/ou informou protocolo ao cliente"},
                    "numero_protocolo_correto": {"peso": 13, "descricao": "Informou número de protocolo corretamente"},
                    "dados_campo_notas": {"peso": 13, "descricao": "Inseriu nome, sobrenome e célula no campo notas"},
                    "registro_claro_completo": {"peso": 13, "descricao": "Registrou informações de forma clara e completa"},
                    "abertura_os_completa": {"peso": 13, "descricao": "Descreveu mensagem para Gasista com dados completos"},
                    "utilizou_comgas_mais": {"peso": 13, "descricao": "Utilizou Comgás Mais quando processo disponível"},
                    "categorizacao_sem_duplicacao": {"peso": 13, "descricao": "Categorizou sem gerar abertura indevida/duplicada"},
                    "endereco_reclamacao_obras": {"peso": 13, "descricao": "Inseriu endereço nos campos corretos (reclamação obras)"}
                }
            },
            "conhecimento_produtos": {
                "peso": 11,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "informacoes_corretas": {"peso": 11, "descricao": "Passou informações corretas conforme procedimento"},
                    "reajuste_tarifario": {"peso": 11, "descricao": "Informou corretamente regras do Reajuste Tarifário"}
                }
            },
            "oportunidades_negocio": {
                "peso": 10,
                "tipo": TipoAvaliacao.NC,
                "subitems": {
                    "ofertou_debito_automatico": {"peso": 10, "descricao": "Ofertou débito automático"},
                    "ofertou_conta_email": {"peso": 10, "descricao": "Ofertou conta por e-mail"},
                    "ensinou_comgas_virtual": {"peso": 10, "descricao": "Ensinou/fomentou uso do Comgás Virtual"}
                }
            },
            "direcionou_pesquisa": {
                "peso": 5,
                "tipo": TipoAvaliacao.NC,
                "descricao": "Direcionou cliente para pesquisa de satisfação"
            },

            # 4. NCG - Falhas Graves (peso 100 cada)
            "etica": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "subitems": {
                    "comentarios_negativos_atendimento": {"peso": 100, "descricao": "Ríspido ou descortês"},
                    "comentarios_negativos_marca": {"peso": 100, "descricao": "Comentários negativos sobre Comgás"},
                    "comentarios_negativos_prestadores": {"peso": 100, "descricao": "Comentários negativos sobre prestadores/colaboradores"},
                    "comentarios_negativos_concorrentes": {"peso": 100, "descricao": "Comentários negativos sobre concorrentes"},
                    "julgamentos_pessoais": {"peso": 100, "descricao": "Refletiu em percepções/julgamentos pessoais"},
                    "irritabilidade_baixo_calao": {"peso": 100, "descricao": "Demonstrou irritabilidade, palavrões, ironia"},
                    "informacoes_nao_veridicas": {"peso": 100, "descricao": "Passou informações não verídicas"}
                }
            },
            "procedimento_incorreto": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "subitems": {
                    "debito_automatico_incorreto": {"peso": 100, "descricao": "Não cadastrou débito automático corretamente"},
                    "email_incorreto": {"peso": 100, "descricao": "Não cadastrou fatura por e-mail corretamente"},
                    "prazos_incorretos": {"peso": 100, "descricao": "Não informou prazos corretamente"},
                    "valores_incorretos": {"peso": 100, "descricao": "Não informou valores corretamente"}
                }
            },
            "direcionamento_incorreto": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "descricao": "Não direcionou caso para área responsável"
            },
            "registro_incompleto": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "descricao": "Não realizou registro ou registro incompleto no campo notas"
            },
            "os_incorreta": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "subitems": {
                    "nao_salvou_os": {"peso": 100, "descricao": "Não salvou e gerou OS com número"},
                    "averiguacao_indevida": {"peso": 100, "descricao": "Abriu averiguação indevidamente"}
                }
            },
            "desconectou_indevidamente": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "descricao": "Desconectou cliente indevidamente"
            },
            "induziu_encerramento": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "descricao": "Induziu consumidor a encerrar contato"
            },
            "confirmacao_dados_ausente": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "subitems": {
                    "solicitacao_sem_confirmacao": {"peso": 100, "descricao": "Abriu solicitação para N2 sem confirmação (não sitiado)"},
                    "sem_confirmacao_impacto": {"peso": 100, "descricao": "Não confirmou dados em situações de impacto"},
                    "sem_validacao_cep": {"peso": 100, "descricao": "Não validou CEP/cidade em situações de impacto"}
                }
            },
            "verificacao_os_incompleta": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "subitems": {
                    "nao_verificou_segmento": {"peso": 100, "descricao": "Não verificou segmento"},
                    "nao_verificou_status_instalacao": {"peso": 100, "descricao": "Não verificou status da instalação"},
                    "nao_verificou_status_ramal": {"peso": 100, "descricao": "Não verificou status do ramal"},
                    "nao_verificou_tipo_medicao": {"peso": 100, "descricao": "Não verificou tipo de medição"}
                }
            },
            "reajuste_percentual_incorreto": {
                "peso": 100,
                "tipo": TipoAvaliacao.NCG,
                "descricao": "Informou incorretamente percentual do Reajuste Tarifário"
            }
        }

        # Padrões aprimorados para detecção automática
        self.padroes_deteccao = {
            "saudacao_comgas": [
                r"comg[aá]s(?:\s+aqui)?", r"bom\s+dia(?:\s+senhor|a)?", 
                r"boa\s+tarde(?:\s+senhor|a)?", r"boa\s+noite(?:\s+senhor|a)?",
                r"meu\s+nome\s+[eé]\s+\w+", r"como\s+posso\s+ajud[aá]-?l[oa]",
                r"empresa\s+comg[aá]s", r"atendimento\s+comg[aá]s"
            ],
            "cortesia": [
                r"por\s+favor", r"por\s+gentileza", r"obrigad[oa](?:\s+pela)?",
                r"com\s+licen[çc]a", r"desculpe(?:-me)?", r"perd[ãa]o",
                r"gostaria(?:\s+de)?", r"entendo(?:\s+sua)?", r"compreendo(?:\s+sua)?",
                r"muito\s+obrigad[oa]", r"agradeço", r"de\s+nada"
            ],
            "procedimentos": [
                r"cpf(?:\s+ou\s+cnpj)?", r"rg(?:\s+ou\s+documento)?", 
                r"documento(?:\s+de\s+identidade)?", r"protocolo(?:\s+n[úu]mero)?",
                r"n[úu]mero(?:\s+de\s+protocolo)?", r"confirmar(?:\s+os\s+dados)?",
                r"validar(?:\s+informa[çc][õo]es)?", r"cadastro(?:\s+do\s+cliente)?",
                r"endere[çc]o(?:\s+completo)?", r"telefone(?:\s+de\s+contato)?"
            ],
            "callback": [
                r"queda(?:\s+da)?\s+liga[çc][ãa]o", r"retornar(?:\s+para)?\s+(?:esse\s+)?(?:mesmo\s+)?n[úu]mero",
                r"mesmo\s+n[úu]mero(?:\s+que\s+ligou)?", r"ligar(?:\s+de\s+volta)?(?:\s+para)?",
                r"callback(?:\s+no\s+mesmo\s+n[úu]mero)?"
            ],
            "problemas_linguagem": [
                r"t[áa]\s+bom", r"pra\s+mim", r"pros(?:\s+\w+)?", r"n[eé](?:\s+mesmo)?",
                r"tipo\s+assim", r"meio\s+que", r"da[ií](?:\s+que)?",
                r"\w+ando\s+\w+ando", r"\w+indo\s+\w+indo",  # gerundismo
                r"ah[,\s]", r"[eé]h[,\s]", r"oxe", r"uai"
            ],
            "negativos_graves": [
                r"n[ãa]o\s+posso(?:\s+fazer\s+nada)?", r"imposs[íi]vel(?:\s+resolver)?",
                r"n[ãa]o\s+consigo(?:\s+ajudar)?", r"n[ãa]o\s+[eé]\s+comigo",
                r"reclame\s+com(?:\s+outro)?", r"problema\s+(?:[eé]\s+)?seu",
                r"n[ãa]o\s+[eé]\s+minha\s+(?:responsabilidade|culpa)",
                r"voc[eê](?:\s+que\s+tem\s+que)?", r"isso\s+a[ií]\s+[eé]\s+problema"
            ],
            "identificacao_positiva": [
                r"nome\s+completo", r"confirmar\s+identidade", r"validar\s+dados",
                r"pessoa\s+de\s+contato", r"email(?:\s+de\s+contato)?",
                r"telefone(?:\s+celular)?", r"rg(?:\s+ou\s+cpf)?",
                r"documento(?:\s+de\s+identifica[çc][ãa]o)?"
            ],
            "abertura_st": [
                r"protocolo(?:\s+gerado)?", r"st(?:\s+aberta)?", r"ordem(?:\s+de\s+servi[çc]o)?",
                r"os(?:\s+n[úu]mero)?", r"solicita[çc][ãa]o(?:\s+registrada)?",
                r"atendimento(?:\s+n[úu]mero)?", r"chamado(?:\s+aberto)?"
            ]
        }
    
    def analyze_call_quality(self, transcript: str, duration: Optional[int] = None,
                           customer_satisfaction_score: Optional[float] = None,
                           sentiment_data: Optional[Dict] = None,
                           customer_id: Optional[str] = None,
                           agent_id: Optional[str] = None) -> Dict[str, Any]:
        """
        Analisa qualidade da ligação conforme critérios oficiais da Comgás

        Args:
            transcript (str): Transcrição da ligação
            duration (int, optional): Duração da ligação em segundos
            customer_satisfaction_score (float, optional): Score de satisfação do cliente
            sentiment_data (dict, optional): Dados de análise de sentimento
            customer_id (str, optional): ID do cliente para auditoria
            agent_id (str, optional): ID do agente para auditoria

        Returns:
            Dict com análise detalhada conforme formulário Comgás
        """
        start_time = time.time()
        analysis_id = None

        try:
            # Validação de entrada se disponível
            if validate_call_request:
                validation_result = validate_call_request(
                    transcript=transcript,
                    duration=duration,
                    customer_satisfaction_score=customer_satisfaction_score,
                    customer_id=customer_id,
                    agent_id=agent_id
                )
                
                if not validation_result["is_valid"]:
                    quality_logger.log_validation_error(
                        "call_analysis_input",
                        {"errors": validation_result["errors"]},
                        {
                            "transcript_length": len(transcript) if transcript else 0,
                            "duration": duration,
                            "customer_id": customer_id,
                            "agent_id": agent_id
                        }
                    )
                    return {
                        'overall_quality_score': 0.0,
                        'validation_errors': validation_result["errors"],
                        'processing_time': time.time() - start_time,
                        'error': f"Dados inválidos: {'; '.join(validation_result['errors'])}"
                    }
                
                # Usa dados normalizados se validação passou
                normalized_data = validation_result["normalized_data"]
                transcript = normalized_data["transcript"]
                duration = normalized_data["duration"]
                customer_satisfaction_score = normalized_data["customer_satisfaction_score"]
                customer_id = normalized_data["customer_id"]
                agent_id = normalized_data["agent_id"]
            
            # Log do início da análise
            analysis_id = quality_logger.log_analysis_start(
                transcript_length=len(transcript),
                customer_id=customer_id,
                agent_id=agent_id,
                duration=duration
            )
            # Normaliza o texto
            normalized_text = self._normalize_text(transcript)

            # Análise por categoria conforme formulário Comgás
            analise_completa = {}
            total_pontos_perdidos = 0
            total_pontos_possiveis = 0
            falhas_graves = []

            # 1. Análise de cada critério
            for criterio_nome, criterio_config in self.criterios_comgas.items():
                resultado_criterio = self._avaliar_criterio(
                    criterio_nome, criterio_config, normalized_text, transcript
                )
                analise_completa[criterio_nome] = resultado_criterio

                # Contabiliza pontos e detecta falhas graves
                if resultado_criterio['tipo'] == TipoAvaliacao.NCG:
                    if not resultado_criterio['conforme']:
                        falha_grave = {
                            'criterio': criterio_nome,
                            'peso': resultado_criterio['peso'],
                            'descricao': resultado_criterio['descricao']
                        }
                        falhas_graves.append(falha_grave)
                        
                        # Log de violação NCG para auditoria
                        quality_logger.log_ncg_violation(
                            analysis_id=analysis_id,
                            violation_type=criterio_nome,
                            criterion=criterio_config.get('descricao', criterio_nome),
                            weight=resultado_criterio['peso'],
                            customer_id=customer_id,
                            agent_id=agent_id
                        )
                else:
                    total_pontos_possiveis += resultado_criterio['peso']
                    if not resultado_criterio['conforme']:
                        total_pontos_perdidos += resultado_criterio['peso']

            # 2. Cálculo do score final
            score_final = self._calcular_score_final(
                total_pontos_possiveis, total_pontos_perdidos, falhas_graves
            )

            # 3. Diagnóstico de resolução
            diagnostico = self._avaliar_diagnostico_resolucao(normalized_text)

            # 4. Resultado consolidado
            processing_time = time.time() - start_time

            resultado = {
                'analysis_id': analysis_id,
                'overall_quality_score': score_final,
                'score_detalhado': {
                    'pontos_possiveis': total_pontos_possiveis,
                    'pontos_perdidos': total_pontos_perdidos,
                    'percentual_conformidade': ((total_pontos_possiveis - total_pontos_perdidos) / total_pontos_possiveis * 100) if total_pontos_possiveis > 0 else 0
                },
                'falhas_graves': falhas_graves,
                'tem_falha_grave': len(falhas_graves) > 0,
                'analise_por_criterio': analise_completa,
                'diagnostico_resolucao': self._format_diagnostico(diagnostico),
                'processing_time': processing_time,
                'metadata': {
                    'duration': duration,
                    'customer_satisfaction_score': customer_satisfaction_score,
                    'transcript_length': len(transcript),
                    'criterios_avaliados': len(self.criterios_comgas),
                    'customer_id': customer_id,
                    'agent_id': agent_id
                }
            }

            # Validação do resultado se disponível
            if QualityAnalysisValidator:
                validation_result = QualityAnalysisValidator.validate_quality_result(resultado)
                if not validation_result["is_valid"]:
                    quality_logger.log_analysis_error(
                        analysis_id=analysis_id,
                        error_message=validation_result["error"],
                        error_type="result_validation_failed",
                        transcript_length=len(transcript)
                    )
                    resultado["validation_warnings"] = [validation_result["error"]]
                else:
                    resultado = validation_result["normalized_result"]

            # Log de conclusão
            quality_logger.log_analysis_complete(
                analysis_id=analysis_id,
                overall_score=score_final,
                processing_time=processing_time,
                has_ncg=len(falhas_graves) > 0,
                criteria_evaluated=len(self.criterios_comgas)
            )

            logger.info(f"Análise Comgás concluída em {processing_time:.2f}s - Score: {score_final}")
            return resultado

        except Exception as e:
            processing_time = time.time() - start_time
            
            # Log do erro
            if analysis_id:
                quality_logger.log_analysis_error(
                    analysis_id=analysis_id,
                    error_message=str(e),
                    error_type=type(e).__name__,
                    transcript_length=len(transcript) if transcript else 0
                )
            
            logger.error(f"Erro na análise de qualidade Comgás: {str(e)}")
            return {
                'analysis_id': analysis_id,
                'overall_quality_score': 0.0,
                'score_detalhado': {'pontos_possiveis': 0, 'pontos_perdidos': 0, 'percentual_conformidade': 0},
                'falhas_graves': [],
                'tem_falha_grave': False,
                'analise_por_criterio': {},
                'diagnostico_resolucao': "Erro na análise - dados insuficientes",
                'processing_time': processing_time,
                'error': str(e),
                'error_type': type(e).__name__
            }
    
    def _normalize_text(self, text: str) -> str:
        """Normaliza o texto para análise mantendo acentos"""
        text = text.lower()
        # Remove pontuação mas mantém acentos
        text = re.sub(r'[^\w\sáéíóúâêîôûãõç]', ' ', text)
        text = re.sub(r'\s+', ' ', text)  # Remove espaços extras
        return text.strip()

    def _avaliar_criterio(self, criterio_nome: str, criterio_config: Dict,
                         normalized_text: str, original_text: str) -> Dict[str, Any]:
        """Avalia um critério específico conforme formulário Comgás"""

        # Delega a avaliação para o evaluator apropriado
        method_name = f"_avaliar_{criterio_nome}"
        if hasattr(self.evaluators, method_name):
            evaluator_method = getattr(self.evaluators, method_name)
            return evaluator_method(normalized_text, criterio_config)
        else:
            # Avaliação genérica para critérios não implementados
            return {
                'conforme': True,
                'peso': criterio_config.get('peso', 0),
                'tipo': criterio_config.get('tipo', TipoAvaliacao.NC),
                'descricao': criterio_config.get('descricao', 'Critério não avaliado'),
                'detalhes': f'Avaliação automática para {criterio_nome} não implementada'
            }

    def _encontrar_padroes(self, text: str, padroes: List[str]) -> List[str]:
        """Encontra padrões regex no texto"""
        encontrados = []
        for padrao in padroes:
            matches = re.findall(padrao, text, re.IGNORECASE)
            encontrados.extend(matches)
        return encontrados

    def _calcular_score_final(self, pontos_possiveis: int, pontos_perdidos: int,
                             falhas_graves: List[Dict]) -> float:
        """Calcula score final conforme metodologia Comgás"""

        # Se há falha grave, score é automaticamente baixo
        if falhas_graves:
            return 0.0

        # Calcula percentual de conformidade
        if pontos_possiveis == 0:
            return 10.0

        percentual = ((pontos_possiveis - pontos_perdidos) / pontos_possiveis) * 100

        # Converte para escala 0-10
        score = (percentual / 100) * 10

        return round(score, 1)

    def _format_diagnostico(self, diagnostico: Dict[str, bool]) -> str:
        """Formata diagnóstico de dicionário para string"""
        if diagnostico.get('resolvido') and diagnostico.get('sem_falhas'):
            return "Atendimento resolvido sem falhas detectadas"
        elif diagnostico.get('resolvido'):
            return "Atendimento resolvido com algumas não conformidades"
        elif diagnostico.get('sem_falhas'):
            return "Sem falhas graves, mas resolução não confirmada"
        else:
            return "Atendimento com problemas - requer revisão"

    def _avaliar_diagnostico_resolucao(self, text: str) -> Dict[str, bool]:
        """Avalia critérios de diagnóstico de resolução"""

        # Indicadores de resolução
        indicadores_resolucao = [
            r"resolvido", r"solucionado", r"atendido", r"finalizado",
            r"protocolo.*gerado", r"os.*aberta", r"agendado"
        ]

        # Indicadores de problemas
        indicadores_problemas = [
            r"não.*resolvido", r"pendente", r"problema.*continua",
            r"não.*consegui", r"impossível.*resolver"
        ]

        resolvido = len(self._encontrar_padroes(text, indicadores_resolucao)) > 0
        sem_problemas = len(self._encontrar_padroes(text, indicadores_problemas)) == 0

        return {
            "resolvido": resolvido,
            "sem_falhas": sem_problemas
        }

# Instância global do analisador
quality_analyzer = CallQualityAnalyzer()
