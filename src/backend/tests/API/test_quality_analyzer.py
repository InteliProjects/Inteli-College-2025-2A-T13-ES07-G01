"""
Testes unitários para o CallQualityAnalyzer
Testa conformidade com critérios oficiais da Comgás
"""

import pytest
import sys
import os

# Adiciona o diretório app ao path para importações
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'app'))

from backend.app.services.quality_analyzer import CallQualityAnalyzer, TipoAvaliacao


class TestCallQualityAnalyzer:
    """Testes para o analisador de qualidade de chamadas Comgás"""

    def setup_method(self):
        """Setup para cada teste"""
        self.analyzer = CallQualityAnalyzer()

    def test_analyzer_initialization(self):
        """Testa inicialização do analisador"""
        assert self.analyzer is not None
        assert hasattr(self.analyzer, 'criterios_comgas')
        assert hasattr(self.analyzer, 'padroes_deteccao')
        assert hasattr(self.analyzer, 'evaluators')

    def test_criterios_comgas_structure(self):
        """Testa estrutura dos critérios da Comgás"""
        criterios = self.analyzer.criterios_comgas

        # Verifica se categorias principais existem
        assert 'abertura_contato' in criterios
        assert 'cordialidade' in criterios
        assert 'etica' in criterios

        # Verifica estrutura de um critério NC
        abertura = criterios['abertura_contato']
        assert 'peso' in abertura
        assert 'tipo' in abertura
        assert 'subitems' in abertura
        assert abertura['peso'] == 5
        assert abertura['tipo'] == TipoAvaliacao.NC

        # Verifica estrutura de um critério NCG
        etica = criterios['etica']
        assert etica['peso'] == 100
        assert etica['tipo'] == TipoAvaliacao.NCG

    def test_normalize_text(self):
        """Testa normalização de texto"""
        text = "Olá! Como posso ajudá-lo? É sobre GÁS?"
        normalized = self.analyzer._normalize_text(text)

        assert normalized == "olá como posso ajudá lo é sobre gás"
        assert "!" not in normalized
        assert "?" not in normalized
        assert normalized.islower()

    def test_encontrar_padroes(self):
        """Testa busca de padrões regex"""
        text = "bom dia, meu nome é João da Comgás"
        padroes = [r"bom dia", r"comgás", r"joão"]

        encontrados = self.analyzer._encontrar_padroes(text, padroes)

        assert len(encontrados) >= 2  # Deve encontrar "bom dia" e "comgás"
        assert any("dia" in item.lower() for item in encontrados)

    def test_analyze_call_quality_basic(self):
        """Testa análise básica de qualidade"""
        transcript = """
        Bom dia, Comgás, meu nome é Maria. Como posso ajudá-lo?
        Cliente: Preciso de informações sobre minha conta.
        Atendente: Claro, posso ajudar. Por favor, me confirme seu CPF.
        Cliente: 123.456.789-00
        Atendente: Obrigada. Vou verificar sua conta.
        """

        result = self.analyzer.analyze_call_quality(transcript)

        # Verifica estrutura do resultado
        assert 'overall_quality_score' in result
        assert 'score_detalhado' in result
        assert 'falhas_graves' in result
        assert 'tem_falha_grave' in result
        assert 'analise_por_criterio' in result
        assert 'diagnostico_resolucao' in result
        assert 'processing_time' in result
        assert 'metadata' in result

        # Verifica tipos dos dados
        assert isinstance(result['overall_quality_score'], (int, float))
        assert isinstance(result['falhas_graves'], list)
        assert isinstance(result['tem_falha_grave'], bool)
        assert isinstance(result['analise_por_criterio'], dict)

    def test_abertura_contato_conforme(self):
        """Testa avaliação de abertura de contato conforme"""
        transcript = """
        Bom dia, Comgás, meu nome é Ana. Como posso ajudá-lo?
        Em caso de queda da ligação, posso retornar para esse mesmo número?
        """

        result = self.analyzer.analyze_call_quality(transcript)

        # Deve detectar saudação e identificação Comgás
        abertura_resultado = result['analise_por_criterio']['abertura_contato']
        assert abertura_resultado['peso'] == 5
        assert abertura_resultado['tipo'] == TipoAvaliacao.NC

    def test_cordialidade_conforme(self):
        """Testa avaliação de cordialidade conforme"""
        transcript = """
        Por favor, aguarde um momento. Obrigada pela sua paciência.
        Gostaria de ajudá-lo com mais alguma coisa. Muito obrigada!
        """

        result = self.analyzer.analyze_call_quality(transcript)

        cordialidade_resultado = result['analise_por_criterio']['cordialidade']
        assert cordialidade_resultado['peso'] == 8
        # Deve detectar múltiplas expressões de cortesia

    def test_etica_nao_conforme(self):
        """Testa detecção de falhas éticas (NCG)"""
        transcript_problematico = """
        Olha, essa Comgás é uma droga mesmo.
        O atendimento aqui é péssimo, não sei por que vocês reclamam.
        """

        result = self.analyzer.analyze_call_quality(transcript_problematico)

        # Deve detectar falha grave ética
        assert result['tem_falha_grave'] == True
        assert len(result['falhas_graves']) > 0

        falha_etica = None
        for falha in result['falhas_graves']:
            if falha['criterio'] == 'etica':
                falha_etica = falha
                break

        assert falha_etica is not None
        assert falha_etica['peso'] == 100

    def test_score_calculation_sem_falhas_graves(self):
        """Testa cálculo de score sem falhas graves"""
        transcript_bom = """
        Bom dia, Comgás, meu nome é João. Como posso ajudá-lo?
        Por favor, me confirme seus dados. Obrigado.
        Vou verificar seu histórico. Aguarde, por favor.
        Consegui resolver sua solicitação. Protocolo 123456.
        Posso ajudá-lo com mais alguma coisa? Tenha um bom dia!
        """

        result = self.analyzer.analyze_call_quality(transcript_bom)

        assert result['tem_falha_grave'] == False
        assert result['overall_quality_score'] > 0
        assert result['score_detalhado']['percentual_conformidade'] >= 0

    def test_score_calculation_com_falhas_graves(self):
        """Testa cálculo de score com falhas graves"""
        transcript_ruim = """
        Oi. Sou da Comgás.
        Ah, que droga, você de novo reclamando!
        Não sei resolver isso não. Desliga aí.
        """

        result = self.analyzer.analyze_call_quality(transcript_ruim)

        assert result['tem_falha_grave'] == True
        assert result['overall_quality_score'] == 0.0  # NCG = score zerado

    def test_diagnostico_resolucao(self):
        """Testa diagnóstico de resolução"""
        transcript_resolvido = """
        Problema resolvido com sucesso.
        Protocolo gerado: 123456.
        Sua solicitação foi atendida.
        """

        result = self.analyzer.analyze_call_quality(transcript_resolvido)

        diagnostico = result['diagnostico_resolucao']
        assert 'resolvido' in diagnostico.lower()
        assert isinstance(diagnostico, str)

    def test_metadata_extraction(self):
        """Testa extração de metadados"""
        transcript = "Teste simples"
        duration = 300  # 5 minutos
        satisfaction = 8.5

        result = self.analyzer.analyze_call_quality(
            transcript=transcript,
            duration=duration,
            customer_satisfaction_score=satisfaction
        )

        metadata = result['metadata']
        assert metadata['duration'] == duration
        assert metadata['customer_satisfaction_score'] == satisfaction
        assert metadata['transcript_length'] == len(transcript)
        assert metadata['criterios_avaliados'] == len(self.analyzer.criterios_comgas)

    def test_error_handling(self):
        """Testa tratamento de erros"""
        # Testa com texto vazio
        result = self.analyzer.analyze_call_quality("")
        assert 'error' not in result
        assert result['overall_quality_score'] >= 0

        # Testa com None
        result = self.analyzer.analyze_call_quality(None)
        assert 'error' in result
        assert result['overall_quality_score'] == 0.0

    def test_multiple_criteria_evaluation(self):
        """Testa avaliação de múltiplos critérios"""
        transcript_completo = """
        Bom dia! Comgás, meu nome é Carlos. Como posso ajudá-lo?
        Em caso de queda, posso retornar para esse mesmo número?

        Por favor, me confirme seu nome. Obrigado.
        Vou analisar seu histórico de atendimentos.

        Entendo sua necessidade. Vou abrir um protocolo.
        Protocolo gerado: 789123. Anote, por favor.

        Gostaria de cadastrar débito automático?
        Posso enviar sua fatura por e-mail também.

        Posso ajudá-lo com mais alguma coisa?
        Vou transferir para pesquisa de satisfação. Tenha um bom dia!
        """

        result = self.analyzer.analyze_call_quality(transcript_completo)

        # Verifica se múltiplos critérios foram avaliados
        analise = result['analise_por_criterio']
        assert len(analise) > 5  # Deve avaliar vários critérios

        # Verifica critérios específicos que devem estar conformes
        criterios_esperados = [
            'abertura_contato', 'cordialidade', 'identificacao_positiva',
            'abertura_sts', 'oportunidades_negocio', 'direcionou_pesquisa'
        ]

        for criterio in criterios_esperados:
            if criterio in analise:
                # Não deve ter falhas graves
                assert analise[criterio]['tipo'] != TipoAvaliacao.NCG or analise[criterio]['conforme']


    def test_induziu_encerramento_detecta_inducao(self):
        """Testa detecção de indução a encerramento"""
        transcript_inducao = """
        Cliente: Na verdade eu tinha uma outra dúvida também...
        Atendente: Ah, já resolvemos o principal, né? Isso é bem rapidinho, pode ligar depois.
        Cliente: Mas é importante...
        Atendente: Olha, tá tudo certo, qualquer coisa você retorna depois, tá bom?
        """

        result = self.analyzer.analyze_call_quality(transcript_inducao)

        # Deve detectar indução a encerramento (NCG)
        induziu = result['analise_por_criterio']['induziu_encerramento']
        assert induziu['peso'] == 100
        assert induziu['tipo'] == TipoAvaliacao.NCG
        assert induziu['conforme'] == False  # Deve detectar a indução
        assert len(induziu['detalhes']['padroes_inducao_encontrados']) > 0
        assert len(induziu['detalhes']['cliente_quis_continuar']) > 0

    def test_induziu_encerramento_sem_inducao(self):
        """Testa quando não há indução a encerramento"""
        transcript_ok = """
        Cliente: Tenho uma outra dúvida também...
        Atendente: Claro! Fico à disposição. Qual é sua dúvida?
        Cliente: Sobre minha conta...
        Atendente: Vou verificar para você. Tem mais alguma coisa que posso esclarecer?
        """

        result = self.analyzer.analyze_call_quality(transcript_ok)

        induziu = result['analise_por_criterio']['induziu_encerramento']
        assert induziu['conforme'] == True  # Não deve detectar indução

    def test_confirmacao_dados_ausente_detecta_problema(self):
        """Testa detecção de dados sem confirmação"""
        transcript_sem_confirmacao = """
        Cliente: Meu CPF é 123.456.789-00
        Atendente: Ok, vou fazer a alteração cadastral.
        Cliente: Meu telefone é 11987654321
        Atendente: Certo, já atualizei aqui no sistema.
        """

        result = self.analyzer.analyze_call_quality(transcript_sem_confirmacao)

        confirmacao = result['analise_por_criterio']['confirmacao_dados_ausente']
        assert confirmacao['peso'] == 100
        assert confirmacao['tipo'] == TipoAvaliacao.NCG
        assert confirmacao['conforme'] == False  # Deve detectar ausência de confirmação
        assert len(confirmacao['detalhes']['dados_sensiveis_mencionados']) > 0
        assert len(confirmacao['detalhes']['confirmacoes_realizadas']) == 0

    def test_confirmacao_dados_com_confirmacao(self):
        """Testa quando há confirmação adequada"""
        transcript_com_confirmacao = """
        Cliente: Meu CPF é 123.456.789-00
        Atendente: Pode confirmar o CPF para mim, por favor?
        Cliente: 123.456.789-00
        Atendente: Perfeito, obrigado pela confirmação.
        """

        result = self.analyzer.analyze_call_quality(transcript_com_confirmacao)

        confirmacao = result['analise_por_criterio']['confirmacao_dados_ausente']
        assert confirmacao['conforme'] == True  # Deve considerar adequado

    def test_analise_historico_detecta_consulta(self):
        """Testa detecção de consulta ao histórico"""
        transcript_historico = """
        Atendente: Deixe-me consultar seu histórico aqui...
        Atendente: Vi que você já ligou 3 vezes sobre isso.
        Atendente: Baseado no histórico, vou dar continuidade ao atendimento anterior.
        """

        result = self.analyzer.analyze_call_quality(transcript_historico)

        historico = result['analise_por_criterio']['analise_historico']
        assert historico['conforme'] == True  # Deve detectar consulta
        assert len(historico['detalhes']['consultas_historico']) > 0
        assert historico['detalhes']['total_evidencias'] > 0

    def test_analise_historico_sem_consulta(self):
        """Testa quando não há consulta ao histórico"""
        transcript_sem_historico = """
        Atendente: Como posso ajudá-lo?
        Cliente: Tenho um problema com minha conta.
        Atendente: Vou resolver para você agora mesmo.
        """

        result = self.analyzer.analyze_call_quality(transcript_sem_historico)

        historico = result['analise_por_criterio']['analise_historico']
        assert historico['conforme'] == False  # Não deve detectar consulta

    def test_identificacao_positiva_detecta_solicitacao(self):
        """Testa detecção de solicitação de identificação"""
        transcript_identificacao = """
        Atendente: Para continuar, preciso confirmar seu CPF.
        Cliente: 123.456.789-00
        Atendente: Vou validar seus dados no sistema.
        Atendente: Preciso criar uma pessoa de contato. Qual seu e-mail?
        """

        result = self.analyzer.analyze_call_quality(transcript_identificacao)

        identificacao = result['analise_por_criterio']['identificacao_positiva']
        assert identificacao['conforme'] == True  # Deve detectar identificação
        assert identificacao['detalhes']['score_detalhado']['solicitou_dados'] == True
        assert identificacao['detalhes']['categorias_ativas'] > 1

    def test_identificacao_positiva_sem_identificacao(self):
        """Testa quando não há identificação adequada"""
        transcript_sem_id = """
        Cliente: Preciso resolver um problema.
        Atendente: Claro, vou resolver para você.
        Cliente: Muito obrigado!
        """

        result = self.analyzer.analyze_call_quality(transcript_sem_id)

        identificacao = result['analise_por_criterio']['identificacao_positiva']
        assert identificacao['conforme'] == False  # Não deve detectar identificação

    def test_ncg_zerado_com_novas_implementacoes(self):
        """Testa que NCG detectados zeram o score"""
        transcript_com_ncg = """
        Cliente: Tenho mais uma dúvida importante...
        Atendente: Ah, já resolvemos tudo, né? Pode ligar depois que é rapidinho.
        Cliente: Mas preciso resolver hoje...
        Atendente: Tá bom, qualquer coisa você retorna.
        """

        result = self.analyzer.analyze_call_quality(transcript_com_ncg)

        # Score deve ser 0 devido ao NCG detectado
        assert result['overall_quality_score'] == 0.0
        assert result['tem_falha_grave'] == True
        assert len(result['falhas_graves']) > 0


if __name__ == '__main__':
    pytest.main([__file__, '-v'])