import time
import re
import torch
from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
from typing import Dict, List, Any, Tuple
import logging
import os

logger = logging.getLogger(__name__)

class AdvancedSentimentAnalysisService:
    def __init__(self):
        self.device = "cuda" if torch.cuda.is_available() else "cpu"
        self.models = {}
        # Permitir desabilitar carregamento de modelos em testes/ambientes leves
        disable_ml = os.getenv("DISABLE_ML_MODELS") == "1" or os.getenv("TEST_MODE") == "1"
        if disable_ml:
            logger.info("Carregamento de modelos ML desabilitado (TEST_MODE/DISABLE_ML_MODELS)")
            self.models['sentiment'] = None
        else:
            self._load_models()
        
        # Mapeamento de emoções em português
        self.emotion_mapping = {
            'joy': 'alegria',
            'sadness': 'tristeza', 
            'anger': 'raiva',
            'fear': 'medo',
            'surprise': 'surpresa',
            'disgust': 'nojo',
            'satisfaction': 'satisfação',
            'frustration': 'frustração',
            'confusion': 'confusão',
            'gratitude': 'gratidão',
            'politeness': 'cordialidade',
            'impatience': 'impaciência'
        }
        
        # Palavras-chave para detecção de contexto de atendimento
        self.service_keywords = {
            'problema': ['problema', 'erro', 'falha', 'defeito', 'não funciona', 'estranho', 'errado'],
            'satisfação': ['obrigado', 'obrigada', 'parabéns', 'excelente', 'ótimo', 'perfeito', 'beleza'],
            'insatisfação': ['péssimo', 'ruim', 'horrível', 'decepcionado', 'revoltado', 'irritado'],
            'dúvida': ['como', 'quando', 'onde', 'qual', 'dúvida', 'pergunta', 'não entendo'],
            'urgência': ['urgente', 'rápido', 'preciso', 'emergência', 'imediato'],
            'cortesia': ['por favor', 'obrigado', 'desculpa', 'com licença', 'boa tarde', 'bom dia'],
            'resolução': ['resolvido', 'solucionado', 'esclarecido', 'explicado', 'entendi'],
            'procedimento': ['verificar', 'analisar', 'confirmar', 'encaminhar', 'providenciar']
        }

    def _load_models(self):
        """Carrega os modelos necessários"""
        try:
            logger.info(f"Carregando modelos no device: {self.device}")
            
            # Modelo principal para sentimento em português
            self.models['sentiment'] = pipeline(
                "sentiment-analysis",
                model="neuralmind/bert-base-portuguese-cased",
                device=0 if self.device == "cuda" else -1,
                top_k=None
            )
            
            # Para emoções, usaremos análise baseada em regras e contexto
            # (modelos específicos de emoção em português são limitados)
            
            logger.info("Modelos carregados com sucesso")
            
        except Exception as e:
            logger.error(f"Erro ao carregar modelos: {str(e)}")
            self.models['sentiment'] = None

    async def analyze_text_advanced(self, 
                                   text: str, 
                                   analyze_speakers: bool = True,
                                   detect_emotions: bool = True,
                                   context_analysis: bool = True) -> Dict[str, Any]:
        """Análise avançada de sentimento com emoções e contexto"""
        
        start_time = time.time()
        
        try:
            # 1. Parsear speakers e dividir conversação
            speakers_data = self._parse_speakers(text)
            
            # 2. Análise de sentimento geral
            overall_sentiment = await self._analyze_overall_sentiment(text)
            
            # 3. Análise por speaker
            speakers_analysis = []
            if analyze_speakers and speakers_data:
                speakers_analysis = await self._analyze_by_speaker(speakers_data)
            
            # 4. Detecção de emoções granulares
            emotions = []
            if detect_emotions:
                emotions = self._detect_granular_emotions(text, speakers_data)
            
            # 5. Análise de contexto e timeline emocional
            conversation_flow = []
            emotional_timeline = []
            if context_analysis:
                conversation_flow = self._analyze_conversation_flow(speakers_data)
                emotional_timeline = self._create_emotional_timeline(speakers_data)
            
            # 6. Gerar insights automáticos
            insights = self._generate_insights(speakers_data, overall_sentiment, emotions)
            
            # 7. Indicadores de qualidade de atendimento
            service_quality = self._analyze_service_quality(speakers_data, overall_sentiment)
            
            processing_time = time.time() - start_time
            
            return {
                "text": text,
                "overall_sentiment_score": overall_sentiment['score'],
                "overall_sentiment_label": overall_sentiment['label'],
                "overall_confidence": overall_sentiment['confidence'],
                "conversation_flow": conversation_flow,
                "emotional_timeline": emotional_timeline,
                "speakers_analysis": speakers_analysis,
                "detected_emotions": emotions,
                "insights": insights,
                "service_quality_indicators": service_quality,
                "processing_time": processing_time,
                "analysis_version": "2.0"
            }
            
        except Exception as e:
            logger.error(f"Erro na análise avançada: {str(e)}")
            return self._generate_fallback_analysis(text, time.time() - start_time)

    def _parse_speakers(self, text: str) -> List[Dict[str, Any]]:
        """Extrai e parsea speakers da transcrição"""
        try:
            speakers_data = []
            lines = text.strip().split('\n')
            
            for line in lines:
                line = line.strip()
                if ':' in line and ('Speaker' in line or 'speaker' in line):
                    # Formato: "Speaker A: texto"
                    parts = line.split(':', 1)
                    if len(parts) == 2:
                        speaker = parts[0].strip()
                        content = parts[1].strip()
                        
                        speakers_data.append({
                            'speaker': speaker,
                            'content': content,
                            'order': len(speakers_data) + 1
                        })
            
            return speakers_data
            
        except Exception as e:
            logger.error(f"Erro ao parsear speakers: {str(e)}")
            return []

    async def _analyze_overall_sentiment(self, text: str) -> Dict[str, Any]:
        """Análise de sentimento geral do texto"""
        try:
            if self.models.get('sentiment'):
                # Remove quebras de linha e formata para análise
                clean_text = re.sub(r'\n+', ' ', text)
                clean_text = re.sub(r'Speaker [AB]:', '', clean_text)
                clean_text = clean_text.strip()
                
                result = self.models['sentiment'](clean_text)
                
                if result and len(result) > 0:
                    # Pega o resultado com maior confiança
                    best_result = max(result, key=lambda x: x['score'])
                    
                    # Mapeia labels para português
                    label_mapping = {
                        'POSITIVE': 'positive',
                        'NEGATIVE': 'negative', 
                        'NEUTRAL': 'neutral'
                    }
                    
                    label = label_mapping.get(best_result['label'], 'neutral')
                    score = best_result['score'] if label == 'positive' else -best_result['score'] if label == 'negative' else 0
                    
                    return {
                        'score': score,
                        'label': label,
                        'confidence': best_result['score']
                    }
            
            # Fallback
            return {'score': 0.0, 'label': 'neutral', 'confidence': 0.5}
            
        except Exception as e:
            logger.error(f"Erro na análise geral: {str(e)}")
            return {'score': 0.0, 'label': 'neutral', 'confidence': 0.5}

    async def _analyze_by_speaker(self, speakers_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Análise individual por speaker"""
        analysis_results = []
        
        for speaker_info in speakers_data:
            try:
                content = speaker_info['content']
                
                # Análise de sentimento individual
                sentiment = await self._analyze_overall_sentiment(content)
                
                # Detecção de emoções específicas para este speaker
                emotions = self._detect_emotions_for_text(content)
                
                # Frases-chave
                key_phrases = self._extract_key_phrases(content)
                
                # Qualidade da interação
                interaction_quality = self._assess_interaction_quality(content, speaker_info['speaker'])
                
                analysis_results.append({
                    'speaker': speaker_info['speaker'],
                    'sentiment_score': sentiment['score'],
                    'sentiment_label': sentiment['label'],
                    'emotions': emotions,
                    'key_phrases': key_phrases,
                    'interaction_quality': interaction_quality
                })
                
            except Exception as e:
                logger.error(f"Erro na análise do speaker {speaker_info['speaker']}: {str(e)}")
                
        return analysis_results

    def _detect_granular_emotions(self, text: str, speakers_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Detecta emoções granulares no texto completo"""
        emotions = []
        
        # Análise baseada em palavras-chave e contexto
        emotion_patterns = {
            'gratidão': ['obrigado', 'obrigada', 'agradeço', 'muito obrigado'],
            'frustração': ['estranho', 'não faz sentido', 'não costumo', 'irritado'],
            'cordialidade': ['boa tarde', 'tudo bem', 'por favor', 'com licença'],
            'satisfação': ['beleza', 'perfeito', 'ótimo', 'excelente'],
            'confiança': ['tenho certeza', 'claro', 'sim senhor', 'pode enviar'],
            'dúvida': ['estranho', 'tem certeza', 'como assim', 'não entendo'],
            'profissionalismo': ['analisei', 'identifiquei', 'verificamos', 'providenciar']
        }
        
        text_lower = text.lower()
        
        for emotion, patterns in emotion_patterns.items():
            matches = []
            total_score = 0
            
            for pattern in patterns:
                if pattern in text_lower:
                    matches.append(pattern)
                    total_score += 1
            
            if matches:
                score = min(total_score / len(patterns), 1.0)
                emotions.append({
                    'emotion': emotion,
                    'score': score,
                    'confidence': score,
                    'evidence': matches
                })
        
        return sorted(emotions, key=lambda x: x['score'], reverse=True)

    def _detect_emotions_for_text(self, text: str) -> List[Dict[str, Any]]:
        """Detecta emoções para um texto específico"""
        emotions = []
        text_lower = text.lower()
        
        # Padrões específicos de emoção
        if any(word in text_lower for word in ['obrigado', 'obrigada', 'agradeço']):
            emotions.append({'emotion': 'gratidão', 'score': 0.8, 'confidence': 0.8, 'evidence': []})
        
        if any(word in text_lower for word in ['estranho', 'não faz sentido']):
            emotions.append({'emotion': 'confusão', 'score': 0.7, 'confidence': 0.7, 'evidence': []})
        
        if any(word in text_lower for word in ['boa tarde', 'tudo bem']):
            emotions.append({'emotion': 'cordialidade', 'score': 0.9, 'confidence': 0.9, 'evidence': []})
        
        return emotions

    def _extract_key_phrases(self, text: str) -> List[str]:
        """Extrai frases-chave do texto"""
        key_phrases = []
        
        # Frases que indicam contexto importante
        phrases_patterns = [
            r'não faz sentido.*?',
            r'muito obrigado.*?',
            r'tem certeza.*?',
            r'pode enviar.*?',
            r'boa tarde.*?',
            r'tenha uma ótima.*?'
        ]
        
        for pattern in phrases_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            key_phrases.extend(matches[:2])  # Máximo 2 por padrão
        
        return key_phrases[:5]  # Máximo 5 frases-chave

    def _assess_interaction_quality(self, content: str, speaker: str) -> str:
        """Avalia a qualidade da interação do speaker"""
        content_lower = content.lower()
        
        # Indicadores de qualidade para atendente (Speaker A)
        if 'speaker a' in speaker.lower():
            positive_indicators = ['analisei', 'identifiquei', 'verificamos', 'providenciar', 'obrigado']
            if any(indicator in content_lower for indicator in positive_indicators):
                return 'Profissional'
            return 'Adequado'
        
        # Indicadores para cliente (Speaker B)  
        else:
            if any(word in content_lower for word in ['obrigado', 'beleza', 'perfeito']):
                return 'Satisfeito'
            elif any(word in content_lower for word in ['estranho', 'não faz sentido']):
                return 'Questionando'
            return 'Neutro'

    def _analyze_conversation_flow(self, speakers_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Analisa o fluxo da conversa"""
        flow = []
        
        for i, speaker_info in enumerate(speakers_data):
            phase = "abertura" if i < 2 else "desenvolvimento" if i < len(speakers_data) - 2 else "fechamento"
            
            flow.append({
                'order': i + 1,
                'speaker': speaker_info['speaker'],
                'phase': phase,
                'content_summary': speaker_info['content'][:100] + "..." if len(speaker_info['content']) > 100 else speaker_info['content'],
                'interaction_type': self._classify_interaction_type(speaker_info['content'])
            })
        
        return flow

    def _classify_interaction_type(self, content: str) -> str:
        """Classifica o tipo de interação"""
        content_lower = content.lower()
        
        if any(word in content_lower for word in ['boa tarde', 'bom dia', 'com quem eu falo']):
            return 'saudação'
        elif any(word in content_lower for word in ['cpf', 'endereço', 'confirmar']):
            return 'identificação'
        elif any(word in content_lower for word in ['problema', 'estranho', 'reclamação']):
            return 'relato_problema'
        elif any(word in content_lower for word in ['analisei', 'verificar', 'identifiquei']):
            return 'análise_técnica'
        elif any(word in content_lower for word in ['obrigado', 'beleza', 'ótima tarde']):
            return 'finalização'
        else:
            return 'diálogo'

    def _create_emotional_timeline(self, speakers_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Cria linha do tempo emocional da conversa"""
        timeline = []
        
        for i, speaker_info in enumerate(speakers_data):
            emotion_snapshot = self._detect_emotions_for_text(speaker_info['content'])
            
            timeline.append({
                'moment': i + 1,
                'speaker': speaker_info['speaker'],
                'dominant_emotion': emotion_snapshot[0]['emotion'] if emotion_snapshot else 'neutro',
                'intensity': emotion_snapshot[0]['score'] if emotion_snapshot else 0.5,
                'context': self._classify_interaction_type(speaker_info['content'])
            })
        
        return timeline

    def _generate_insights(self, speakers_data: List[Dict[str, Any]], overall_sentiment: Dict[str, Any], emotions: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Gera insights automáticos da conversa"""
        insights = []
        
        # Insight sobre resolução
        if any('pode enviar' in speaker['content'].lower() for speaker in speakers_data):
            insights.append({
                'insight_type': 'resolução',
                'description': 'Atendimento resultou em ação concreta (envio de relatório)',
                'relevance_score': 0.9,
                'evidence': ['pode enviar', 'providenciar o envio']
            })
        
        # Insight sobre cordialidade
        cordial_words = ['obrigado', 'boa tarde', 'por favor']
        if sum(1 for speaker in speakers_data for word in cordial_words if word in speaker['content'].lower()) >= 3:
            insights.append({
                'insight_type': 'cordialidade',
                'description': 'Conversa manteve alto nível de cordialidade entre as partes',
                'relevance_score': 0.8,
                'evidence': cordial_words
            })
        
        # Insight sobre satisfação final
        if overall_sentiment['label'] == 'positive':
            insights.append({
                'insight_type': 'satisfação',
                'description': 'Cliente demonstrou satisfação com o atendimento recebido',
                'relevance_score': 0.85,
                'evidence': ['sentimento geral positivo']
            })
        
        return insights

    def _analyze_service_quality(self, speakers_data: List[Dict[str, Any]], overall_sentiment: Dict[str, Any]) -> Dict[str, Any]:
        """Analisa indicadores de qualidade do atendimento"""
        
        # Contar interações do atendente
        agent_interactions = [s for s in speakers_data if 'speaker a' in s['speaker'].lower()]
        
        quality_indicators = {
            'profissionalismo_score': 0.0,
            'resolução_efetiva': False,
            'cordialidade_score': 0.0,
            'tempo_resposta_adequado': True,  # Assumido como adequado para esta análise
            'satisfação_cliente': overall_sentiment['label'],
            'pontos_fortes': [],
            'pontos_melhoria': []
        }
        
        # Análise de profissionalismo
        prof_keywords = ['analisei', 'identifiquei', 'verificamos', 'providenciar']
        prof_count = sum(1 for agent in agent_interactions for keyword in prof_keywords 
                        if keyword in agent['content'].lower())
        quality_indicators['profissionalismo_score'] = min(prof_count / len(agent_interactions), 1.0) if agent_interactions else 0
        
        # Resolução efetiva
        if any('pode enviar' in agent['content'].lower() for agent in agent_interactions):
            quality_indicators['resolução_efetiva'] = True
            quality_indicators['pontos_fortes'].append('Providenciou solução concreta')
        
        # Cordialidade
        cordial_count = sum(1 for speaker in speakers_data 
                           for word in ['obrigado', 'por favor', 'boa tarde'] 
                           if word in speaker['content'].lower())
        quality_indicators['cordialidade_score'] = min(cordial_count / 5, 1.0)  # Normalizado por 5
        
        if quality_indicators['cordialidade_score'] > 0.6:
            quality_indicators['pontos_fortes'].append('Manteve cordialidade durante todo atendimento')
        
        return quality_indicators

    def _generate_fallback_analysis(self, text: str, processing_time: float) -> Dict[str, Any]:
        """Gera análise básica em caso de erro"""
        return {
            "text": text,
            "overall_sentiment_score": 0.0,
            "overall_sentiment_label": "neutral",
            "overall_confidence": 0.5,
            "conversation_flow": [],
            "emotional_timeline": [],
            "speakers_analysis": [],
            "detected_emotions": [],
            "insights": [{
                'insight_type': 'sistema',
                'description': 'Análise executada com funcionalidades limitadas',
                'relevance_score': 0.3,
                'evidence': ['fallback_mode']
            }],
            "service_quality_indicators": {},
            "processing_time": processing_time,
            "analysis_version": "2.0-fallback"
        }

# Instância única do serviço
sentiment_service = AdvancedSentimentAnalysisService()
