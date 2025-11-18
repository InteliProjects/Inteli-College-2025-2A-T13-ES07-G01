import os
import time
import logging
import re
from typing import Dict, Any, List

try:
    from transformers import pipeline
    import torch
    HAS_TRANSFORMERS = True
except ImportError:
    HAS_TRANSFORMERS = False

logger = logging.getLogger(__name__)

class CallClassificationService:
    """Serviço para classificação de categorias de chamadas usando PLN"""
    
    def __init__(self):
        self.categories = [
            "reclamacao_preco_conta_gas",
            "ligacao_gas_unidade",
            "emergencia",
            "vazamento_gas",
            "pagamento_conta",
            "desconhecido"
        ]
        self.model_name = "joeddav/xlm-roberta-large-xnli"  # Modelo mais adequado para português
        self.local_model = None
        
        # Keywords para cada categoria (refinadas)
        self.keywords = {
            "reclamacao_preco_conta_gas": [
                'aumento', 'caro', 'alto', 'valor', 'fatura', 'conta', 'estranho', 'não faz sentido', 'reclamar', 'reclamação', 'disparou', 'absurdo'
            ],
            "ligacao_gas_unidade": [
                'ligar', 'ligação', 'instalar', 'unidade', 'estabelecimento', 'ativar', 'conectar'
            ],
            "emergencia": [
                'emergência', 'urgente', 'socorro', 'acidente', 'rápido', 'imediato'
            ],
            "vazamento_gas": [
                'vazamento', 'cheiro', 'gás', 'vazando', 'fuga', 'perigo'
            ],
            "pagamento_conta": [
                'quero pagar', 'gostaria de pagar', 'pagamento', 'pagar', 'boleto', 'vencimento', 'atraso', 'parcela', 'quitar'
            ],
            "desconhecido": []
        }
        
        # Pesos para palavras-chave (para dar mais relevância a termos específicos)
        self.keyword_weights = {
            "reclamacao_preco_conta_gas": {
                'aumento': 2.0, 'caro': 2.0, 'alto': 2.0, 'estranho': 1.5, 'não faz sentido': 2.0, 'reclamar': 2.0, 'reclamação': 2.0, 'disparou': 2.0, 'absurdo': 2.0,
                'valor': 1.0, 'fatura': 1.0, 'conta': 1.0
            },
            "pagamento_conta": {
                'quero pagar': 3.0, 'gostaria de pagar': 3.0, 'pagar': 2.0, 'pagamento': 2.0, 'boleto': 1.5, 'vencimento': 1.5, 'atraso': 1.5, 'parcela': 1.5, 'quitar': 2.0
            }
            # Outras categorias mantêm peso padrão 1.0
        }
        
        # Tenta carregar modelo local (pode ser desabilitado por flag de ambiente)
        disable_ml = os.getenv("DISABLE_ML_MODELS") == "1" or os.getenv("TEST_MODE") == "1"
        if disable_ml:
            logger.info("Carregamento de modelos ML desabilitado por variável de ambiente. Usando keywords.")
            self.local_model = None
        else:
            self._load_local_model()
    
    def _load_local_model(self):
        """Carrega o modelo local da Hugging Face para classificação zero-shot"""
        if not HAS_TRANSFORMERS:
            logger.info("Transformers não disponível. Usando modo baseado em keywords apenas.")
            return
            
        try:
            logger.info("Carregando modelo local para classificação...")
            
            # Usamos pipeline de zero-shot classification diretamente
            self.local_model = pipeline(
                "zero-shot-classification",
                model=self.model_name,
                device=0 if torch.cuda.is_available() else -1
            )
            
            logger.info("Modelo local carregado com sucesso!")
            
        except Exception as e:
            logger.warning(f"Não foi possível carregar o modelo local: {str(e)}")
            logger.info("Usando classificação baseada em keywords como fallback")
    
    def classify_call(self, transcript: str, language: str = "pt") -> Dict[str, Any]:
        """
        Classifica a categoria de uma transcrição de chamada.
        
        Args:
            transcript (str): Transcrição da chamada
            language (str): Idioma (padrão: pt)
        
        Returns:
            Dict com category, confidence, evidence, detailed_scores e processing_time
        """
        start_time = time.time()
        
        try:
            if self.local_model and HAS_TRANSFORMERS:
                result = self._classify_with_model(transcript)
            else:
                result = self._classify_with_keywords(transcript)
            
            processing_time = time.time() - start_time
            result["processing_time"] = processing_time
            
            logger.info(f"Classificação concluída em {processing_time:.2f}s")
            return result
            
        except Exception as e:
            logger.error(f"Erro na classificação: {str(e)}")
            return {
                "category": "desconhecido",
                "confidence": 0.0,
                "evidence": [],
                "detailed_scores": {},
                "processing_time": time.time() - start_time,
                "error": str(e)
            }
    
    def _classify_with_model(self, transcript: str) -> Dict[str, Any]:
        """Classifica usando modelo zero-shot"""
        # Trunca se necessário
        max_length = 512
        if len(transcript) > max_length * 4:
            transcript = transcript[:max_length * 4]
        
        # Executa zero-shot classification
        result = self.local_model(
            transcript,
            candidate_labels=self.categories,
            multi_label=False
        )
        
        # Extrai melhor categoria
        best_index = result['scores'].index(max(result['scores']))
        category = result['labels'][best_index]
        confidence = result['scores'][best_index]
        
        # Calcula detailed_scores e evidências (apenas palavras-chave)
        scores, evidence_dict = self._compute_keyword_scores(transcript)
        detailed_scores = {cat: {"score": scores[cat], "evidence": evidence_dict.get(cat, [])} for cat in self.categories}
        
        # Evidências para a categoria escolhida
        evidence = evidence_dict.get(category, [])
        
        return {
            "category": category,
            "confidence": confidence,
            "evidence": evidence,
            "detailed_scores": detailed_scores
        }
    
    def _classify_with_keywords(self, transcript: str) -> Dict[str, Any]:
        """Classificação fallback baseada em keywords"""
        logger.info("Usando classificação baseada em keywords")
        
        # Calcula scores e evidências
        scores, evidence_dict = self._compute_keyword_scores(transcript)
        
        # Encontra a categoria com maior score
        if all(score == 0 for score in scores.values()):
            return {"category": "desconhecido", "confidence": 0.0, "evidence": [], "detailed_scores": {}}
        
        max_score = max(scores.values())
        best_cat = max(scores, key=scores.get)
        confidence = min(1.0, max_score / 10.0)
        
        # Evidências para a categoria escolhida
        evidence = evidence_dict.get(best_cat, [])
        
        # Detailed scores
        detailed_scores = {cat: {"score": scores[cat], "evidence": evidence_dict.get(cat, [])} for cat in self.categories}
        
        return {
            "category": best_cat,
            "confidence": confidence,
            "evidence": evidence,
            "detailed_scores": detailed_scores
        }
    
    def _compute_keyword_scores(self, transcript: str) -> tuple:
        """Calcula scores e evidence_dict (apenas palavras-chave)"""
        normalized_text = self._normalize_text(transcript)
        
        scores = {cat: 0.0 for cat in self.categories}
        evidence_dict = {cat: [] for cat in self.categories}
        
        for cat, kws in self.keywords.items():
            for kw in kws:
                count = len(re.findall(rf'\b{re.escape(kw)}\b', normalized_text))
                if count > 0:
                    weight = self.keyword_weights.get(cat, {}).get(kw, 1.0)
                    scores[cat] += count * weight
                    evidence_dict[cat].append(kw)
        
        return scores, evidence_dict
    
    def _normalize_text(self, text: str) -> str:
        """Normaliza o texto para análise"""
        text = text.lower()
        text = re.sub(r'[^\w\s]', ' ', text)  # Remove pontuação
        text = re.sub(r'\s+', ' ', text)  # Remove espaços extras
        return text.strip()
    
    def batch_classify_calls(self, transcripts: list, language: str = "pt") -> list:
        """
        Classifica múltiplas transcrições.
        
        Args:
            transcripts (list): Lista de transcrições
            language (str): Idioma
        
        Returns:
            List com resultados de cada classificação
        """
        results = []
        
        for transcript in transcripts:
            result = self.classify_call(transcript, language)
            results.append(result)
        
        return results

call_classification_service = CallClassificationService()