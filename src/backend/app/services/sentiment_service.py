import os
import time
import logging
import requests
from typing import Dict, Any

try:
    from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
    import torch
    HAS_TRANSFORMERS = True
except ImportError:
    HAS_TRANSFORMERS = False

logger = logging.getLogger(__name__)

class SentimentAnalysisService:
    """Serviço para análise de sentimento usando modelos da Hugging Face"""
    
    def __init__(self):
        self.huggingface_token = os.getenv("HUGGINGFACE_API_TOKEN")
        self.model_name = "nlptown/bert-base-multilingual-uncased-sentiment"  # Modelo multilíngue
        self.local_model = None
        self.tokenizer = None
        
        # Tenta carregar modelo local primeiro (com possibilidade de desabilitar em testes)
        disable_ml = os.getenv("DISABLE_ML_MODELS") == "1" or os.getenv("TEST_MODE") == "1"
        if disable_ml:
            logger.info("Carregamento de modelos ML desabilitado (TEST_MODE/DISABLE_ML_MODELS)")
            self.local_model = None
        else:
            self._load_local_model()
    
    def _load_local_model(self):
        """Carrega o modelo local da Hugging Face"""
        if not HAS_TRANSFORMERS:
            logger.info("Transformers não disponível. Usando modo API apenas.")
            return
            
        try:
            logger.info("Carregando modelo local de análise de sentimento...")
            
            # Carrega o tokenizer e modelo
            self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
            model = AutoModelForSequenceClassification.from_pretrained(self.model_name)
            
            # Cria o pipeline
            self.local_model = pipeline(
                "sentiment-analysis",
                model=model,
                tokenizer=self.tokenizer,
                top_k=None  # Substituído return_all_scores por top_k
            )
            
            logger.info("Modelo local carregado com sucesso!")
            
        except Exception as e:
            logger.warning(f"Não foi possível carregar o modelo local: {str(e)}")
            logger.info("Usando API da Hugging Face como fallback")
    
    def analyze_sentiment(self, text: str, language: str = "pt") -> Dict[str, Any]:
        """
        Analisa o sentimento de um texto
        
        Args:
            text (str): Texto para análise
            language (str): Idioma do texto (padrão: português)
        
        Returns:
            Dict com score, label, confidence e tempo de processamento
        """
        start_time = time.time()
        
        try:
            if self.local_model and HAS_TRANSFORMERS:
                result = self._analyze_with_local_model(text)
            elif self.huggingface_token:
                result = self._analyze_with_api(text)
            else:
                # Fallback: análise mock para desenvolvimento
                result = self._analyze_mock(text)
            
            processing_time = time.time() - start_time
            result["processing_time"] = processing_time
            
            logger.info(f"Análise de sentimento concluída em {processing_time:.2f}s")
            return result
            
        except Exception as e:
            logger.error(f"Erro na análise de sentimento: {str(e)}")
            return {
                "sentiment_score": 0.0,
                "sentiment_label": "neutral",
                "confidence": 0.0,
                "processing_time": time.time() - start_time,
                "error": str(e)
            }
    
    def _analyze_with_local_model(self, text: str) -> Dict[str, Any]:
        """Analisa sentimento usando modelo local"""
        
        # Trunca o texto se for muito longo (limite do modelo)
        max_length = 512
        if len(text) > max_length:
            text = text[:max_length]
        
        # Executa a análise
        results = self.local_model(text)
        
        # Processa os resultados
        sentiment_scores = {result['label'].lower(): result['score'] for result in results[0]}
        
        # Mapeia os labels do modelo para nosso padrão
        label_mapping = {
            '1 star': 'negative',
            '2 stars': 'negative', 
            '3 stars': 'neutral',
            '4 stars': 'positive',
            '5 stars': 'positive',
            'negative': 'negative',
            'positive': 'positive',
            'neutral': 'neutral'
        }
        
        # Encontra o sentimento mais provável
        best_label = max(sentiment_scores.items(), key=lambda x: x[1])
        mapped_label = label_mapping.get(best_label[0], 'neutral')
        
        # Calcula score normalizado (-1 a 1)
        if mapped_label == 'positive':
            sentiment_score = best_label[1]
        elif mapped_label == 'negative':
            sentiment_score = -best_label[1]
        else:
            sentiment_score = 0.0
        
        return {
            "sentiment_score": sentiment_score,
            "sentiment_label": mapped_label,
            "confidence": best_label[1]
        }
    
    def _analyze_with_api(self, text: str) -> Dict[str, Any]:
        """Analisa sentimento usando API da Hugging Face"""
        
        if not self.huggingface_token:
            raise Exception("Token da Hugging Face não configurado")
        
        api_url = f"https://api-inference.huggingface.co/models/{self.model_name}"
        
        headers = {
            "Authorization": f"Bearer {self.huggingface_token}",
            "Content-Type": "application/json"
        }
        
        payload = {"inputs": text}
        
        response = requests.post(api_url, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        
        results = response.json()
        
        if isinstance(results, list) and len(results) > 0:
            # Processa os resultados da API
            sentiment_scores = {result['label'].lower(): result['score'] for result in results[0]}
            
            # Mapeia os labels
            label_mapping = {
                '1 star': 'negative',
                '2 stars': 'negative',
                '3 stars': 'neutral', 
                '4 stars': 'positive',
                '5 stars': 'positive'
            }
            
            # Encontra o sentimento mais provável
            best_label = max(sentiment_scores.items(), key=lambda x: x[1])
            mapped_label = label_mapping.get(best_label[0], 'neutral')
            
            # Calcula score normalizado
            if mapped_label == 'positive':
                sentiment_score = best_label[1]
            elif mapped_label == 'negative':
                sentiment_score = -best_label[1]
            else:
                sentiment_score = 0.0
            
            return {
                "sentiment_score": sentiment_score,
                "sentiment_label": mapped_label,
                "confidence": best_label[1]
            }
        
        raise Exception("Resposta inválida da API")
    
    def _analyze_mock(self, text: str) -> Dict[str, Any]:
        """Análise mock para desenvolvimento (quando não há ML disponível)"""
        logger.info("Usando análise mock (desenvolvimento)")
        
        # Análise simples baseada em palavras-chave
        text_lower = text.lower()
        
        positive_words = ['obrigado', 'obrigada', 'excelente', 'ótimo', 'bom', 'perfeito', 
                         'maravilhoso', 'satisfeito', 'contente', 'feliz', 'parabéns']
        negative_words = ['ruim', 'péssimo', 'horrível', 'terrível', 'insatisfeito', 
                         'irritado', 'problema', 'reclamação', 'cancelar', 'processar']
        
        positive_count = sum(1 for word in positive_words if word in text_lower)
        negative_count = sum(1 for word in negative_words if word in text_lower)
        
        if positive_count > negative_count:
            sentiment_label = "positive"
            sentiment_score = min(0.8, 0.5 + (positive_count * 0.1))
            confidence = 0.7
        elif negative_count > positive_count:
            sentiment_label = "negative"
            sentiment_score = max(-0.8, -0.5 - (negative_count * 0.1))
            confidence = 0.7
        else:
            sentiment_label = "neutral"
            sentiment_score = 0.0
            confidence = 0.6
        
        return {
            "sentiment_score": sentiment_score,
            "sentiment_label": sentiment_label,
            "confidence": confidence
        }
    
    def batch_analyze_sentiment(self, texts: list, language: str = "pt") -> list:
        """
        Analisa sentimento de múltiplos textos
        
        Args:
            texts (list): Lista de textos para análise
            language (str): Idioma dos textos
        
        Returns:
            List com resultados de cada análise
        """
        results = []
        
        for text in texts:
            result = self.analyze_sentiment(text, language)
            results.append(result)
        
        return results


sentiment_service = SentimentAnalysisService()
