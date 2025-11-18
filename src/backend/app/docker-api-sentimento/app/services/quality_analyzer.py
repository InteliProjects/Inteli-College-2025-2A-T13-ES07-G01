import json
import re
import time
import logging
from typing import Dict, List, Any
from datetime import datetime

logger = logging.getLogger(__name__)

class CallQualityAnalyzer:
    """Serviço para análise de qualidade de ligações telefônicas"""
    
    def __init__(self):
        # Palavras-chave para análise de cordialidade
        self.cordialidade_keywords = {
            'positive': [
                'obrigado', 'obrigada', 'por favor', 'com licença', 'desculpe',
                'bom dia', 'boa tarde', 'boa noite', 'tenha um bom dia',
                'posso ajudar', 'como posso ajudar', 'em que posso ajudar',
                'muito obrigado', 'agradeço', 'gentileza'
            ],
            'negative': [
                'não posso', 'impossível', 'não consigo', 'não sei',
                'não é minha responsabilidade', 'não é comigo',
                'reclame com', 'não é problema meu'
            ]
        }
        
        # Palavras-chave para script compliance
        self.script_keywords = {
            'opening': [
                'comgás', 'bom dia', 'boa tarde', 'boa noite',
                'meu nome é', 'como posso ajudar'
            ],
            'identification': [
                'pode confirmar seu nome', 'cpf', 'rg', 'documento',
                'endereço', 'confirmar dados'
            ],
            'closing': [
                'mais alguma coisa', 'posso ajudar em mais alguma coisa',
                'tenha um bom dia', 'obrigado por entrar em contato',
                'até logo', 'tchau'
            ]
        }
        
        # Palavras-chave gerais para análise
        self.general_keywords = {
            'positive': [
                'satisfeito', 'contente', 'feliz', 'otimo', 'excelente',
                'perfeito', 'maravilhoso', 'agradeço', 'obrigado', 'parabéns'
            ],
            'negative': [
                'insatisfeito', 'irritado', 'bravo', 'revoltado', 'indignado',
                'péssimo', 'horrível', 'terrível', 'reclamação', 'problema',
                'cancelar', 'rescisão', 'processar'
            ]
        }
    
    def analyze_call_quality(self, transcript: str, sentiment_data: Dict = None) -> Dict[str, Any]:
        """
        Analisa a qualidade geral de uma ligação
        
        Args:
            transcript (str): Transcrição da ligação
            sentiment_data (dict): Dados de análise de sentimento
        
        Returns:
            Dict com todas as métricas de qualidade
        """
        start_time = time.time()
        
        try:
            # Normaliza o texto
            normalized_text = self._normalize_text(transcript)
            
            # Análises individuais
            cordialidade_score = self._analyze_cordialidade(normalized_text)
            script_score = self._analyze_script_compliance(normalized_text)
            interaction_score = self._analyze_interaction_quality(normalized_text, sentiment_data)
            
            # Keywords analysis
            keywords_analysis = self._analyze_keywords(normalized_text)
            
            # Score geral (média ponderada)
            overall_score = self._calculate_overall_score(
                cordialidade_score, 
                script_score, 
                interaction_score,
                sentiment_data
            )
            
            processing_time = time.time() - start_time
            
            result = {
                'cordialidade_score': cordialidade_score,
                'script_compliance_score': script_score,
                'interaction_quality_score': interaction_score,
                'overall_quality_score': overall_score,
                'keywords_found': json.dumps(keywords_analysis['keywords'], ensure_ascii=False),
                'positive_keywords_count': keywords_analysis['positive_count'],
                'negative_keywords_count': keywords_analysis['negative_count'],
                'processing_time': processing_time
            }
            
            logger.info(f"Análise de qualidade concluída em {processing_time:.2f}s")
            return result
            
        except Exception as e:
            logger.error(f"Erro na análise de qualidade: {str(e)}")
            return {
                'cordialidade_score': 5.0,
                'script_compliance_score': 5.0,
                'interaction_quality_score': 5.0,
                'overall_quality_score': 5.0,
                'keywords_found': '{}',
                'positive_keywords_count': 0,
                'negative_keywords_count': 0,
                'processing_time': time.time() - start_time,
                'error': str(e)
            }
    
    def _normalize_text(self, text: str) -> str:
        """Normaliza o texto para análise"""
        text = text.lower()
        text = re.sub(r'[^\w\s]', ' ', text)  # Remove pontuação
        text = re.sub(r'\s+', ' ', text)      # Remove espaços extras
        return text.strip()
    
    def _analyze_cordialidade(self, text: str) -> float:
        """Analisa o nível de cordialidade na ligação"""
        positive_count = sum(1 for keyword in self.cordialidade_keywords['positive'] 
                           if keyword in text)
        negative_count = sum(1 for keyword in self.cordialidade_keywords['negative'] 
                           if keyword in text)
        
        # Pontuação baseada na proporção de palavras positivas/negativas
        if positive_count + negative_count == 0:
            return 5.0  # Neutro se não encontrou palavras-chave
        
        positive_ratio = positive_count / (positive_count + negative_count)
        
        # Converte para escala 0-10
        score = 10 * positive_ratio
        
        # Bônus para múltiplas expressões de cordialidade
        if positive_count >= 3:
            score = min(10.0, score + 1.0)
        
        # Penalidade para muitas expressões negativas
        if negative_count >= 2:
            score = max(0.0, score - 2.0)
        
        return round(score, 1)
    
    def _analyze_script_compliance(self, text: str) -> float:
        """Analisa a aderência ao script de atendimento"""
        scores = []
        
        # Verifica abertura
        opening_count = sum(1 for keyword in self.script_keywords['opening'] 
                          if keyword in text)
        opening_score = min(10.0, opening_count * 2.5)
        scores.append(opening_score)
        
        # Verifica identificação
        identification_count = sum(1 for keyword in self.script_keywords['identification'] 
                                 if keyword in text)
        identification_score = min(10.0, identification_count * 3.0)
        scores.append(identification_score)
        
        # Verifica fechamento
        closing_count = sum(1 for keyword in self.script_keywords['closing'] 
                          if keyword in text)
        closing_score = min(10.0, closing_count * 3.0)
        scores.append(closing_score)
        
        # Média das três componentes
        final_score = sum(scores) / len(scores)
        
        return round(final_score, 1)
    
    def _analyze_interaction_quality(self, text: str, sentiment_data: Dict = None) -> float:
        """Analisa a qualidade da interação"""
        score = 5.0  # Score base
        
        # Fator baseado no sentimento
        if sentiment_data:
            sentiment_score = sentiment_data.get('sentiment_score', 0)
            if sentiment_score > 0.3:
                score += 2.0
            elif sentiment_score < -0.3:
                score -= 2.0
        
        # Analisa comprimento da resposta (indicativo de atenção)
        word_count = len(text.split())
        if word_count > 100:  # Conversas mais longas podem indicar melhor atendimento
            score += 1.0
        elif word_count < 30:  # Conversas muito curtas podem ser problemáticas
            score -= 1.0
        
        # Verifica palavras-chave de qualidade
        quality_positive = ['resolver', 'solucionar', 'ajudar', 'orientar', 'explicar']
        quality_negative = ['não sei', 'não posso', 'impossível', 'não consigo']
        
        positive_count = sum(1 for keyword in quality_positive if keyword in text)
        negative_count = sum(1 for keyword in quality_negative if keyword in text)
        
        score += positive_count * 0.5
        score -= negative_count * 0.8
        
        # Garante que está na faixa 0-10
        score = max(0.0, min(10.0, score))
        
        return round(score, 1)
    
    def _analyze_keywords(self, text: str) -> Dict[str, Any]:
        """Analisa palavras-chave encontradas no texto"""
        found_keywords = {
            'positive': [],
            'negative': []
        }
        
        # Busca palavras-chave positivas
        for keyword in self.general_keywords['positive']:
            if keyword in text:
                found_keywords['positive'].append(keyword)
        
        # Busca palavras-chave negativas
        for keyword in self.general_keywords['negative']:
            if keyword in text:
                found_keywords['negative'].append(keyword)
        
        return {
            'keywords': found_keywords,
            'positive_count': len(found_keywords['positive']),
            'negative_count': len(found_keywords['negative'])
        }
    
    def _calculate_overall_score(self, cordialidade: float, script: float, 
                               interaction: float, sentiment_data: Dict = None) -> float:
        """Calcula o score geral de qualidade"""
        
        # Pesos para cada componente
        weights = {
            'cordialidade': 0.3,
            'script': 0.25,
            'interaction': 0.25,
            'sentiment': 0.2
        }
        
        # Score base calculado
        base_score = (
            cordialidade * weights['cordialidade'] +
            script * weights['script'] +
            interaction * weights['interaction']
        )
        
        # Ajuste baseado no sentimento
        sentiment_adjustment = 0
        if sentiment_data:
            sentiment_score = sentiment_data.get('sentiment_score', 0)
            # Converte score de sentimento (-1 a 1) para ajuste de qualidade
            sentiment_adjustment = sentiment_score * 2 * weights['sentiment'] * 10
        
        overall_score = base_score + sentiment_adjustment
        
        # Garante que está na faixa 0-10
        overall_score = max(0.0, min(10.0, overall_score))
        
        return round(overall_score, 1)

# Instância global do analisador
quality_analyzer = CallQualityAnalyzer()