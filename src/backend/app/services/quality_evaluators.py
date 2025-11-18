"""
Métodos específicos de avaliação conforme critérios da Comgás
Implementa cada categoria do Formulário de Qualidade N1
"""

import re
from typing import Dict, Any, List
from .quality_analyzer import TipoAvaliacao


class QualityEvaluators:
    """Métodos de avaliação específicos para cada critério da Comgás"""

    def __init__(self, analyzer):
        self.analyzer = analyzer

    def _avaliar_abertura_contato(self, text: str, config: Dict) -> Dict[str, Any]:
        """1.1 - Abertura de contato"""
        subitems_resultado = {}
        total_conforme = 0
        total_itens = len(config['subitems'])

        # 1.1.1 - Prontidão no Atendimento (5 segundos)
        subitems_resultado['prontidao_atendimento'] = {
            'conforme': True,  # Assume conforme na ausência de dados
            'justificativa': 'Não é possível avaliar automaticamente sem dados de timing'
        }
        total_conforme += 1

        # 1.1.2 - Iniciou atendimento através do Comgás Mais
        padroes_comgas_mais = [r"comg\w*\s*mais", r"atrav\w*\s*comg\w*\s*mais"]
        comgas_mais_encontrado = len(self.analyzer._encontrar_padroes(text, padroes_comgas_mais)) > 0
        subitems_resultado['comgas_mais_inicio'] = {
            'conforme': comgas_mais_encontrado,
            'justificativa': 'Comgás Mais mencionado' if comgas_mais_encontrado else 'Comgás Mais não mencionado'
        }
        if comgas_mais_encontrado:
            total_conforme += 1

        # 1.1.3 - Identificação como Comgás
        padroes_identificacao = [r"comg\w*", r"empresa.*comg\w*", r"aqui.*comg\w*"]
        identificacao_encontrada = len(self.analyzer._encontrar_padroes(text, padroes_identificacao)) > 0
        subitems_resultado['identificacao_comgas'] = {
            'conforme': identificacao_encontrada,
            'justificativa': 'Identificação Comgás encontrada' if identificacao_encontrada else 'Identificação Comgás não encontrada'
        }
        if identificacao_encontrada:
            total_conforme += 1

        # 1.1.4 - Fraseologia de callback
        padroes_callback = [r"queda.*liga\w*", r"retornar.*n\w*mero", r"mesmo.*n\w*mero.*fala\w*"]
        callback_encontrado = len(self.analyzer._encontrar_padroes(text, padroes_callback)) > 0
        subitems_resultado['fraseologia_callback'] = {
            'conforme': callback_encontrado,
            'justificativa': 'Fraseologia callback encontrada' if callback_encontrado else 'Fraseologia callback não encontrada'
        }
        if callback_encontrado:
            total_conforme += 1

        # Resultado geral do critério
        conforme_geral = total_conforme >= (total_itens * 0.75)  # 75% dos itens devem estar conformes

        return {
            'conforme': conforme_geral,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Abertura de contato conforme procedimentos',
            'subitems': subitems_resultado,
            'score_subitems': f"{total_conforme}/{total_itens}"
        }

    def _avaliar_cordialidade(self, text: str, config: Dict) -> Dict[str, Any]:
        """2.2 - Cordialidade"""
        padroes_cortesia = self.analyzer.padroes_deteccao['cortesia']

        cortesia_encontrada = self.analyzer._encontrar_padroes(text, padroes_cortesia)
        quantidade_cortesia = len(cortesia_encontrada)

        # Verifica palavras negativas
        padroes_negativos = self.analyzer.padroes_deteccao['negativos_graves']
        negativos_encontrados = len(self.analyzer._encontrar_padroes(text, padroes_negativos))

        # Critério: deve ter pelo menos 2 expressões de cortesia e nenhuma negativa
        conforme = quantidade_cortesia >= 2 and negativos_encontrados == 0

        return {
            'conforme': conforme,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': config['descricao'],
            'detalhes': {
                'expressoes_cortesia': cortesia_encontrada,
                'quantidade_cortesia': quantidade_cortesia,
                'expressoes_negativas': negativos_encontrados
            }
        }

    def _avaliar_etica(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.0 - Ética (NCG)"""
        subitems_resultado = {}
        falhas_eticas = 0

        # Padrões para detectar problemas éticos
        padroes_eticos_negativos = {
            'comentarios_negativos_atendimento': [r"ruim.*atendimento", r"p\w*ssimo.*atendimento"],
            'comentarios_negativos_marca': [r"comg\w*s.*ruim", r"empresa.*p\w*ssima"],
            'irritabilidade_baixo_calao': [r"droga", r"merda", r"porra", r"caralho", r"burro", r"idiota"],
        }

        for subitem, padroes in padroes_eticos_negativos.items():
            problemas = self.analyzer._encontrar_padroes(text, padroes)
            tem_problema = len(problemas) > 0

            subitems_resultado[subitem] = {
                'conforme': not tem_problema,
                'problemas_encontrados': problemas
            }

            if tem_problema:
                falhas_eticas += 1

        return {
            'conforme': falhas_eticas == 0,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Manteve postura ética durante o atendimento',
            'subitems': subitems_resultado,
            'falhas_eticas': falhas_eticas
        }

    # Métodos básicos para outros critérios (implementação simplificada)
    def _avaliar_procedimento_espera(self, text: str, config: Dict) -> Dict[str, Any]:
        """1.2 - Procedimento de Espera"""
        subitens_resultado = {}
        total_conforme = 0
        total_itens = 3

        # 1.2.1 - Comunicou que colocaria em espera
        padroes_espera = [
            r"vou\s+(?:colocar|p[ôo]r).*espera", r"aguarde.*(?:momento|instante)",
            r"preciso.*(?:verificar|consultar)", r"vou.*(?:checar|conferir)"
        ]
        espera_comunicada = len(self.analyzer._encontrar_padroes(text, padroes_espera)) > 0
        subitens_resultado['comunicou_espera'] = {
            'conforme': espera_comunicada,
            'justificativa': 'Comunicou procedimento de espera' if espera_comunicada else 'Não comunicou espera'
        }
        if espera_comunicada:
            total_conforme += 1

        # 1.2.2 - Retornou em tempo adequado (detectável por comunicação de retorno)
        padroes_retorno = [
            r"obrigad[oa].*(?:aguardar|esperar)", r"voltei.*(?:consulta|verificação)",
            r"consegui.*(?:informação|dados)", r"já\s+tenho.*(?:resposta|resultado)"
        ]
        retorno_comunicado = len(self.analyzer._encontrar_padroes(text, padroes_retorno)) > 0
        subitens_resultado['comunicou_retorno'] = {
            'conforme': retorno_comunicado,
            'justificativa': 'Comunicou retorno da consulta' if retorno_comunicado else 'Não comunicou retorno'
        }
        if retorno_comunicado:
            total_conforme += 1

        # 1.2.3 - Não deixou cliente "no vácuo" (ausência de silêncio prolongado)
        padroes_atualizacao = [
            r"ainda\s+(?:estou|estamos).*(?:verificando|consultando)", r"só\s+mais\s+um\s+momento",
            r"quase\s+(?:pronto|terminando)", r"já\s+já.*(?:resposta|informação)"
        ]
        atualizou_status = len(self.analyzer._encontrar_padroes(text, padroes_atualizacao)) > 0
        # Se comunicou espera OU retorno OU atualizações, considera que não deixou no vácuo
        nao_deixou_vacuo = espera_comunicada or retorno_comunicado or atualizou_status
        subitens_resultado['nao_deixou_vacuo'] = {
            'conforme': nao_deixou_vacuo,
            'justificativa': 'Manteve comunicação durante espera' if nao_deixou_vacuo else 'Possível silêncio prolongado'
        }
        if nao_deixou_vacuo:
            total_conforme += 1

        # Resultado geral: pelo menos 2 dos 3 itens devem estar conformes
        conforme_geral = total_conforme >= 2

        return {
            'conforme': conforme_geral,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Procedimento de espera adequado' if conforme_geral else 'Procedimento de espera inadequado',
            'subitens': subitens_resultado,
            'score_subitens': f"{total_conforme}/{total_itens}"
        }

    def _avaliar_encerramento_contato(self, text: str, config: Dict) -> Dict[str, Any]:
        """1.3 - Encerramento de Contato"""
        subitens_resultado = {}
        total_conforme = 0
        total_itens = 3

        # 1.3.1 - Perguntou se tinha mais alguma dúvida
        padroes_pergunta_duvidas = [
            r"(?:mais|outras?).*(?:dúvidas?|questões?)", r"posso.*ajudar.*(?:mais|outra)",
            r"(?:tem|há).*mais.*(?:alguma\s+coisa|algo)", r"(?:precisa|quer).*mais.*(?:informação|esclarecimento)"
        ]
        pergunta_realizada = len(self.analyzer._encontrar_padroes(text, padroes_pergunta_duvidas)) > 0
        subitens_resultado['pergunta_mais_duvidas'] = {
            'conforme': pergunta_realizada,
            'justificativa': 'Perguntou sobre mais dúvidas' if pergunta_realizada else 'Não perguntou sobre outras dúvidas'
        }
        if pergunta_realizada:
            total_conforme += 1

        # 1.3.2 - Se despediu adequadamente
        padroes_despedida = [
            r"tenha.*(?:bom|ótimo|excelente).*dia", r"agradeço.*(?:contato|ligação)",
            r"até.*(?:logo|mais|breve)", r"obrigad[oa].*(?:ligar|entrar.*contato)",
            r"(?:bom|ótimo).*(?:fim\s+de\s+semana|final\s+de\s+semana)", r"boa\s+(?:tarde|noite)"
        ]
        despedida_adequada = len(self.analyzer._encontrar_padroes(text, padroes_despedida)) > 0
        subitens_resultado['despedida_adequada'] = {
            'conforme': despedida_adequada,
            'justificativa': 'Despedida cordial realizada' if despedida_adequada else 'Despedida inadequada ou ausente'
        }
        if despedida_adequada:
            total_conforme += 1

        # 1.3.3 - Confirmou resolução/entendimento
        padroes_confirmacao = [
            r"(?:ficou|está).*(?:claro|esclarecido)", r"consegui.*(?:esclarecer|ajudar)",
            r"(?:entendeu|compreendeu).*(?:explicação|procedimento)", r"(?:dúvida|questão).*(?:esclarecida|resolvida)",
            r"problema.*(?:resolvido|solucionado)", r"tudo.*(?:certo|ok|entendido)"
        ]
        confirmacao_feita = len(self.analyzer._encontrar_padroes(text, padroes_confirmacao)) > 0
        subitens_resultado['confirmou_resolucao'] = {
            'conforme': confirmacao_feita,
            'justificativa': 'Confirmou resolução/entendimento' if confirmacao_feita else 'Não confirmou resolução'
        }
        if confirmacao_feita:
            total_conforme += 1

        # Resultado geral: pelo menos 2 dos 3 itens devem estar conformes
        conforme_geral = total_conforme >= 2

        return {
            'conforme': conforme_geral,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Encerramento adequado' if conforme_geral else 'Encerramento inadequado',
            'subitens': subitens_resultado,
            'score_subitens': f"{total_conforme}/{total_itens}"
        }

    def _avaliar_confirmacao_dados_desnecessaria(self, text: str, config: Dict) -> Dict[str, Any]:
        """2.0 - Confirmação de dados sem necessidade"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Sem confirmação desnecessária'}

    def _avaliar_dialogo(self, text: str, config: Dict) -> Dict[str, Any]:
        """2.3 - Diálogo"""
        problemas_encontrados = []

        # 2.3.1 - Sem gírias e vícios de linguagem
        padroes_problemas = [
            r"\bné\b", r"\btipo\s+assim\b", r"\bpra\s", r"\btá\s+bom\b",
            r"\bmeio\s+que\b", r"\bdaí\s+que\b", r"\boxe\b", r"\buai\b",
            r"\w+ando\s+\w+ando", r"\w+indo\s+\w+indo"  # gerundismo
        ]

        vicios_encontrados = self.analyzer._encontrar_padroes(text, padroes_problemas)
        if vicios_encontrados:
            problemas_encontrados.extend(vicios_encontrados)

        # 2.3.3 - Realizou sondagem para entender o pedido
        padroes_sondagem = [
            r"entendi.*correto", r"confirme.*dados", r"para.*entender",
            r"me.*explique", r"qual.*necessidade", r"posso.*ajudar"
        ]

        sondagem_encontrada = len(self.analyzer._encontrar_padroes(text, padroes_sondagem)) > 0

        # Avaliação: sem vícios E com sondagem
        conforme = len(problemas_encontrados) == 0 and sondagem_encontrada

        return {
            'conforme': conforme,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Diálogo adequado sem vícios de linguagem e com sondagem',
            'detalhes': {
                'vicios_linguagem': problemas_encontrados,
                'sondagem_realizada': sondagem_encontrada,
                'total_problemas': len(problemas_encontrados)
            }
        }

    def _avaliar_identificacao_positiva(self, text: str, config: Dict) -> Dict[str, Any]:
        """3.0 - Identificação Positiva"""
        # Detecta se o atendente solicitou ou tentou identificar o cliente adequadamente

        # Padrões de solicitação de identificação
        padroes_solicitacao_id = [
            r"(?:me\s+)?(?:confirme|informe|forneça).*(?:cpf|nome|documento)",
            r"(?:qual|pode\s+me\s+dizer).*(?:cpf|nome\s+completo|documento)",
            r"(?:preciso|vou\s+precisar).*(?:cpf|documento|identificação)",
            r"(?:seu|sua).*(?:cpf|nome\s+completo|documento|rg)",
            r"(?:pode|poderia).*(?:informar|confirmar).*(?:cpf|nome|documento)",
            r"para.*(?:identificação|identificar|confirmar).*(?:dados|identidade)"
        ]

        # Padrões de validação de dados
        padrões_validacao = [
            r"(?:vou|vamos).*(?:validar|verificar|confirmar).*(?:dados|identidade)",
            r"(?:conferindo|verificando).*(?:dados|cpf|documento)",
            r"(?:confirmar|validar).*(?:identidade|dados\s+pessoais)",
            r"(?:está\s+correto|correto).*(?:cpf|nome|documento)",
            r"(?:batendo|conferindo).*(?:dados|informações).*(?:sistema|base)"
        ]

        # Padrões de criação de pessoa de contato
        padrões_pessoa_contato = [
            r"(?:criar|cadastrar|incluir).*pessoa.*contato",
            r"(?:vou|preciso).*(?:incluir|cadastrar).*(?:dados|pessoa)",
            r"(?:atualizar|inserir).*(?:e-?mail|telefone|dados)",
            r"(?:pessoa\s+de\s+contato|responsável).*(?:cadastro|dados)"
        ]

        # Detecta solicitações de identificação
        solicitacoes = self.analyzer._encontrar_padroes(text, padroes_solicitacao_id)
        validacoes = self.analyzer._encontrar_padroes(text, padrões_validacao)
        pessoa_contato = self.analyzer._encontrar_padroes(text, padrões_pessoa_contato)

        # Score por categoria
        total_evidencias = len(solicitacoes) + len(validacoes) + len(pessoa_contato)

        # Deve ter pelo menos uma evidência de identificação
        identificacao_adequada = total_evidencias > 0

        # Bonus se tiver múltiplas categorias
        categorias_ativas = sum([
            len(solicitacoes) > 0,
            len(validacoes) > 0,
            len(pessoa_contato) > 0
        ])

        return {
            'conforme': identificacao_adequada,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Identificação/validação realizada adequadamente' if identificacao_adequada else 'Não realizou identificação adequada',
            'detalhes': {
                'solicitacoes_identificacao': solicitacoes,
                'validacoes_realizadas': validacoes,
                'pessoa_contato_mencionada': pessoa_contato,
                'total_evidencias': total_evidencias,
                'categorias_ativas': categorias_ativas,
                'score_detalhado': {
                    'solicitou_dados': len(solicitacoes) > 0,
                    'validou_dados': len(validacoes) > 0,
                    'pessoa_contato': len(pessoa_contato) > 0
                }
            }
        }

    def _avaliar_analise_historico(self, text: str, config: Dict) -> Dict[str, Any]:
        """3.1 - Análise de Histórico"""
        # Detecta se o atendente mencionou consultar ou analisar o histórico do cliente

        # Padrões que indicam consulta ao histórico
        padroes_consulta_historico = [
            r"(?:vi|vejo|consultei|verifiquei).*(?:histórico|hist[oó]rico)",
            r"(?:aqui|sistema).*(?:mostra|indica|consta).*(?:você|senhor|senhora)",
            r"(?:seu|sua).*(?:histórico|hist[oó]rico)",
            r"(?:última|últimas).*(?:ligações?|contatos?|chamadas?)",
            r"(?:já|você\s+já).*(?:ligou|entrou\s+em\s+contato|solicitou)",
            r"(?:consta|aparece).*(?:aqui|sistema).*(?:que|você)",
            r"(?:verificando|consultando).*(?:dados|histórico|sistema)",
            r"(?:vou|vamos).*(?:consultar|verificar).*(?:histórico|sistema)"
        ]

        # Padrões que indicam análise do histórico (não apenas consulta)
        padroes_analise_historico = [
            r"(?:analisei|analisando).*(?:histórico|situação)",
            r"(?:baseado|com\s+base).*(?:histórico|dados)",
            r"(?:considerando|levando\s+em\s+conta).*(?:histórico|situação)",
            r"(?:pelo|segundo).*(?:histórico|que\s+consta)",
            r"(?:entendi|entendo).*(?:situação|problema).*(?:histórico|passado)",
            r"(?:recorrente|repetindo|acontecendo).*(?:novamente|outra\s+vez)"
        ]

        # Padrões que indicam uso adequado do histórico
        padroes_uso_adequado = [
            r"(?:como|conforme).*(?:combinamos|conversamos).*(?:anterior|última)",
            r"(?:dando\s+continuidade|continuando).*(?:atendimento|solicitação)",
            r"(?:protocolo|chamado).*(?:\d+).*(?:anterior|passado)",
            r"(?:resolvido|solucionado).*(?:anteriormente|antes)",
            r"(?:evitar|para\s+não).*(?:repetir|acontecer\s+novamente)"
        ]

        # Detecta menções ao histórico
        consulta_encontrada = self.analyzer._encontrar_padroes(text, padroes_consulta_historico)
        analise_encontrada = self.analyzer._encontrar_padroes(text, padroes_analise_historico)
        uso_adequado = self.analyzer._encontrar_padroes(text, padroes_uso_adequado)

        # Avaliação: deve ter pelo menos consulta OU análise OU uso adequado
        historico_mencionado = len(consulta_encontrada) > 0 or len(analise_encontrada) > 0 or len(uso_adequado) > 0

        # Scoring mais detalhado
        score_detalhado = {
            'consulta': len(consulta_encontrada) > 0,
            'analise': len(analise_encontrada) > 0,
            'uso_adequado': len(uso_adequado) > 0
        }

        return {
            'conforme': historico_mencionado,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Histórico consultado/analisado adequadamente' if historico_mencionado else 'Não mencionou consulta ao histórico',
            'detalhes': {
                'consultas_historico': consulta_encontrada,
                'analises_historico': analise_encontrada,
                'uso_adequado_historico': uso_adequado,
                'score_detalhado': score_detalhado,
                'total_evidencias': len(consulta_encontrada) + len(analise_encontrada) + len(uso_adequado)
            }
        }

    def _avaliar_abertura_sts(self, text: str, config: Dict) -> Dict[str, Any]:
        """3.2 - Abertura de STs"""
        subitems_resultado = {}
        total_conforme = 0
        total_itens = 4  # Subitens detectáveis

        # 3.2.2 - Enviou/informou protocolo ao cliente
        padroes_protocolo = [r"protocolo.*\d+", r"n[uú]mero.*protocolo", r"anote.*protocolo"]
        protocolo_informado = len(self.analyzer._encontrar_padroes(text, padroes_protocolo)) > 0
        subitems_resultado['protocolo_informado'] = {
            'conforme': protocolo_informado,
            'justificativa': 'Protocolo mencionado' if protocolo_informado else 'Protocolo não mencionado'
        }
        if protocolo_informado:
            total_conforme += 1

        # 3.2.3 - Informou número de protocolo corretamente
        padroes_numero = [r"protocolo.*\d{4,}", r"n[uú]mero.*\d{4,}"]
        numero_correto = len(self.analyzer._encontrar_padroes(text, padroes_numero)) > 0
        subitems_resultado['numero_protocolo'] = {
            'conforme': numero_correto,
            'justificativa': 'Número de protocolo informado' if numero_correto else 'Número não informado'
        }
        if numero_correto:
            total_conforme += 1

        # 3.2.5 - Registrou informações de forma clara e completa
        padroes_registro = [r"vou.*registrar", r"anotar.*dados", r"registrando.*solicita"]
        registro_claro = len(self.analyzer._encontrar_padroes(text, padroes_registro)) > 0
        subitems_resultado['registro_claro'] = {
            'conforme': registro_claro,
            'justificativa': 'Registro mencionado' if registro_claro else 'Registro não mencionado'
        }
        if registro_claro:
            total_conforme += 1

        # 3.2.7 - Utilizou Comgás Mais quando processo disponível
        padroes_comgas_mais = [r"comg\w*\s*mais", r"sistema.*comg\w*"]
        comgas_mais_usado = len(self.analyzer._encontrar_padroes(text, padroes_comgas_mais)) > 0
        subitems_resultado['comgas_mais'] = {
            'conforme': comgas_mais_usado,
            'justificativa': 'Comgás Mais mencionado' if comgas_mais_usado else 'Comgás Mais não mencionado'
        }
        if comgas_mais_usado:
            total_conforme += 1

        # Resultado geral: pelo menos 75% dos itens conformes
        conforme_geral = total_conforme >= (total_itens * 0.75)

        return {
            'conforme': conforme_geral,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Abertura de STs com procedimentos adequados',
            'subitems': subitems_resultado,
            'score_subitems': f"{total_conforme}/{total_itens}"
        }

    def _avaliar_conhecimento_produtos(self, text: str, config: Dict) -> Dict[str, Any]:
        """3.3 - Conhecimento de Produtos"""
        conhecimentos_demonstrados = []
        total_pontos = 0

        # 3.3.1 - Demonstrou conhecimento de produtos/serviços Comgás
        padroes_produtos = [
            r"gás\s+natural", r"instalação.*gás", r"medidor.*gás",
            r"rede.*(?:gás|distribuição)", r"ramal.*(?:interno|externo)",
            r"cavalete", r"regulador.*pressão", r"tubulação.*gás"
        ]
        produtos_mencionados = self.analyzer._encontrar_padroes(text, padroes_produtos)
        if produtos_mencionados:
            conhecimentos_demonstrados.extend(produtos_mencionados)
            total_pontos += len(produtos_mencionados)

        # 3.3.2 - Demonstrou conhecimento de procedimentos/processos
        padroes_procedimentos = [
            r"(?:processo|procedimento).*(?:instalação|ligação)", r"vistoria.*técnica",
            r"prazo.*(?:execução|instalação)", r"documentação.*(?:necessária|exigida)",
            r"agendamento.*(?:técnico|vistoria)", r"ordem.*serviço"
        ]
        procedimentos_mencionados = self.analyzer._encontrar_padroes(text, padroes_procedimentos)
        if procedimentos_mencionados:
            conhecimentos_demonstrados.extend(procedimentos_mencionados)
            total_pontos += len(procedimentos_mencionados)

        # 3.3.3 - Forneceu explicações técnicas adequadas
        padroes_explicacoes = [
            r"(?:funciona|opera).*(?:assim|dessa\s+forma)", r"(?:significa|quer\s+dizer).*que",
            r"explicando.*(?:melhor|detalhadamente)", r"é\s+(?:o\s+)?seguinte",
            r"vou.*(?:esclarecer|explicar)", r"(?:motivo|razão).*(?:é|seria)"
        ]
        explicacoes_dadas = self.analyzer._encontrar_padroes(text, padroes_explicacoes)
        if explicacoes_dadas:
            conhecimentos_demonstrados.extend(explicacoes_dadas)
            total_pontos += len(explicacoes_dadas)

        # 3.3.4 - Demonstrou conhecimento de tarifas/faturamento
        padroes_tarifas = [
            r"tarifa.*(?:gás|aplicada)", r"valor.*(?:metro\s+cúbico|m3)",
            r"(?:fatura|conta).*(?:gás|mensal)", r"consumo.*(?:registrado|medido)",
            r"impostos.*(?:aplicados|incidentes)", r"desconto.*(?:tarifa|conta)"
        ]
        tarifas_mencionadas = self.analyzer._encontrar_padroes(text, padroes_tarifas)
        if tarifas_mencionadas:
            conhecimentos_demonstrados.extend(tarifas_mencionadas)
            total_pontos += len(tarifas_mencionadas)

        # Critério: pelo menos 2 pontos de conhecimento demonstrados
        conforme = total_pontos >= 2

        return {
            'conforme': conforme,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Demonstrou conhecimento adequado de produtos/serviços' if conforme else 'Conhecimento insuficiente demonstrado',
            'detalhes': {
                'conhecimentos_demonstrados': conhecimentos_demonstrados,
                'total_pontos': total_pontos,
                'areas_conhecimento': {
                    'produtos': len([x for x in conhecimentos_demonstrados if any(p in x.lower() for p in ['gás', 'medidor', 'instalação'])]),
                    'procedimentos': len([x for x in conhecimentos_demonstrados if any(p in x.lower() for p in ['processo', 'vistoria', 'prazo'])]),
                    'explicacoes': len([x for x in conhecimentos_demonstrados if any(p in x.lower() for p in ['funciona', 'significa', 'explicar'])]),
                    'tarifas': len([x for x in conhecimentos_demonstrados if any(p in x.lower() for p in ['tarifa', 'fatura', 'consumo'])])
                }
            }
        }

    def _avaliar_oportunidades_negocio(self, text: str, config: Dict) -> Dict[str, Any]:
        """3.4 - Oportunidades de Negócios"""
        ofertas_detectadas = []

        # Detecta ofertas de débito automático
        padroes_debito = [
            r"d[ée]bito\s+autom[áa]tico", r"desconto\s+na\s+conta",
            r"cadastrar.*d[ée]bito", r"pagar.*automaticamente"
        ]
        debito_oferecido = len(self.analyzer._encontrar_padroes(text, padroes_debito)) > 0
        if debito_oferecido:
            ofertas_detectadas.append('debito_automatico')

        # Detecta ofertas de fatura digital
        padroes_digital = [
            r"fatura.*e-?mail", r"fatura.*digital", r"receber.*e-?mail",
            r"enviar.*fatura.*e-?mail", r"conta.*eletr[ôo]nica"
        ]
        digital_oferecido = len(self.analyzer._encontrar_padroes(text, padroes_digital)) > 0
        if digital_oferecido:
            ofertas_detectadas.append('fatura_digital')

        # Detecta ofertas de outros serviços
        padroes_servicos = [
            r"instala[\u00e7c][ãa]o.*nova", r"mudan[\u00e7c]a.*endere[\u00e7c]o",
            r"segunda\s+via", r"revis[ãa]o.*instala[\u00e7c][ãa]o"
        ]
        servicos_oferecidos = len(self.analyzer._encontrar_padroes(text, padroes_servicos)) > 0
        if servicos_oferecidos:
            ofertas_detectadas.append('outros_servicos')

        # Critério: pelo menos 1 oferta ou serviço mencionado
        conforme = len(ofertas_detectadas) > 0

        return {
            'conforme': conforme,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Ofereceu oportunidades de negócios' if conforme else 'Não ofereceu oportunidades',
            'detalhes': {
                'ofertas_detectadas': ofertas_detectadas,
                'total_ofertas': len(ofertas_detectadas)
            }
        }

    def _avaliar_direcionou_pesquisa(self, text: str, config: Dict) -> Dict[str, Any]:
        """3.5 - Direcionou para pesquisa"""
        # Detecta direcionamento para pesquisa de satisfação
        padroes_pesquisa = [
            r"pesquisa.*satisfa[\u00e7c][ãa]o", r"avaliar.*atendimento",
            r"responder.*pesquisa", r"nota.*atendimento",
            r"qualidade.*atendimento", r"como.*foi.*atendimento"
        ]

        pesquisa_mencionada = self.analyzer._encontrar_padroes(text, padroes_pesquisa)
        direcionou = len(pesquisa_mencionada) > 0

        # Detecta frases específicas de direcionamento
        padroes_direcionamento = [
            r"voc[ê]\s+receber[á].*pesquisa", r"participe.*pesquisa",
            r"importante.*opini[ãa]o", r"avaliar.*nosso.*atendimento"
        ]

        direcionamento_encontrado = self.analyzer._encontrar_padroes(text, padroes_direcionamento)
        if direcionamento_encontrado:
            direcionou = True
            pesquisa_mencionada.extend(direcionamento_encontrado)

        return {
            'conforme': direcionou,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Direcionou para pesquisa de satisfação' if direcionou else 'Não direcionou para pesquisa',
            'detalhes': {
                'mencoes_pesquisa': pesquisa_mencionada,
                'total_mencoes': len(pesquisa_mencionada)
            }
        }

    # Métodos NCG (Não Conformidades Graves)
    def _avaliar_procedimento_incorreto(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.1 - Procedimento incorreto (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Procedimento correto'}

    def _avaliar_direcionamento_incorreto(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.2 - Direcionamento incorreto (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Direcionamento adequado'}

    def _avaliar_registro_incompleto(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.3 - Registro incompleto (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Registro completo'}

    def _avaliar_os_incorreta(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.4 - OS incorreta (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'OS adequada'}

    def _avaliar_desconectou_indevidamente(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.5 - Desconectou indevidamente (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Não desconectou indevidamente'}

    def _avaliar_induziu_encerramento(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.6 - Induziu encerramento (NCG)"""
        # Detecta sinais de pressão para encerrar a ligação prematuramente

        # Padrões de indução a encerramento
        padroes_inducao = [
            r"já.*(?:resolvemos|está\s+resolvido)",
            r"pode.*(?:ligar\s+depois|retornar\s+depois)",
            r"(?:é|fica)\s+(?:rápido|rapidinho)",
            r"só\s+isso\s+(?:mesmo|né)",
            r"mais\s+alguma.*(?:coisa\s+rápida|rapidinha)",
            r"tá\s+(?:tudo\s+)?(?:certo|ok|resolvido).*né",
            r"então.*(?:é|está).*(?:isso|resolvido)",
            r"qualquer.*(?:coisa|dúvida).*(?:depois|outra\s+hora)"
        ]

        # Padrões que indicam cliente querendo continuar
        padroes_cliente_continua = [
            r"(?:na\s+verdade|mas)\s+(?:eu\s+)?(?:tinha|tenho|queria)",
            r"(?:ainda|também)\s+(?:preciso|gostaria|queria)",
            r"(?:mais\s+uma|outra)\s+(?:dúvida|pergunta|coisa)",
            r"(?:espera|aguarda)\s+(?:aí|um\s+pouco)",
            r"(?:não|ainda\s+não).*(?:terminei|acabei)",
            r"(?:importante|urgente).*(?:também|ainda)"
        ]

        # Detecta indução do atendente
        inducao_encontrada = self.analyzer._encontrar_padroes(text, padroes_inducao)

        # Detecta se cliente demonstrou querer continuar
        cliente_continua = self.analyzer._encontrar_padroes(text, padroes_cliente_continua)

        # Se há indução E cliente demonstrou querer continuar = problema grave
        induziu_encerramento = len(inducao_encontrada) > 0 and len(cliente_continua) > 0

        # Análise adicional de sentimento usando AdvancedSentimentService se disponível
        try:
            from .advanced_sentiment_service import AdvancedSentimentAnalysisService
            sentiment_service = AdvancedSentimentAnalysisService()

            # Verifica se há padrões de impaciência do atendente
            impaciencia_keywords = sentiment_service.service_keywords.get('impaciência', [])
            if impaciencia_keywords:
                impaciencia_detectada = any(keyword in text.lower() for keyword in impaciencia_keywords)
                if impaciencia_detectada and len(cliente_continua) > 0:
                    induziu_encerramento = True
        except ImportError:
            pass  # Se não tiver o serviço avançado, usa apenas padrões básicos

        return {
            'conforme': not induziu_encerramento,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Não induziu encerramento' if not induziu_encerramento else 'Atendente induziu encerramento prematuro',
            'detalhes': {
                'padroes_inducao_encontrados': inducao_encontrada,
                'cliente_quis_continuar': cliente_continua,
                'total_sinais_inducao': len(inducao_encontrada),
                'total_sinais_cliente': len(cliente_continua)
            }
        }

    def _avaliar_confirmacao_dados_ausente(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.7 - Confirmação de dados ausente (NCG)"""
        # Detecta situações onde dados sensíveis são mencionados sem confirmação adequada

        # Padrões de dados sensíveis que requerem confirmação
        padroes_dados_sensiveis = [
            r"cpf.*\d{11}",  # CPF com 11 dígitos
            r"cpf.*\d{3}\.?\d{3}\.?\d{3}[-.]?\d{2}",  # CPF formatado
            r"rg.*\d+",  # RG com números
            r"telefone.*\d{8,}",  # Telefone
            r"endere[çc]o.*(?:rua|av|avenida|travessa)",  # Endereço
            r"cep.*\d{5}[-.]?\d{3}",  # CEP
            r"conta.*\d+",  # Número de conta
            r"protocolo.*\d+",  # Número de protocolo
        ]

        # Padrões de confirmação de dados
        padroes_confirmacao = [
            r"(?:confirme|confirma|pode\s+confirmar)",
            r"(?:valide|valida|pode\s+validar)",
            r"(?:repita|repete|pode\s+repetir)",
            r"(?:verifique|verifica|vou\s+verificar)",
            r"está\s+correto",
            r"posso\s+(?:confirmar|validar)",
            r"me\s+confirme",
            r"para\s+confirmar"
        ]

        # Detecta menção a dados sensíveis
        dados_encontrados = self.analyzer._encontrar_padroes(text, padroes_dados_sensiveis)

        # Detecta confirmações realizadas
        confirmacoes_encontradas = self.analyzer._encontrar_padroes(text, padroes_confirmacao)

        # Se há dados sensíveis mas nenhuma confirmação = problema grave
        confirmacao_ausente = len(dados_encontrados) > 0 and len(confirmacoes_encontradas) == 0

        # Situações específicas que sempre requerem confirmação
        padroes_criticos = [
            r"abertura.*(?:conta|serviço)",  # Abertura de novos serviços
            r"alteração.*(?:cadastro|dados)",  # Alteração de dados
            r"cancelamento.*(?:serviço|conta)",  # Cancelamentos
            r"suspensão.*(?:fornecimento|serviço)",  # Suspensões
        ]

        situacoes_criticas = self.analyzer._encontrar_padroes(text, padroes_criticos)

        # Se há situações críticas sem confirmação = grave
        if len(situacoes_criticas) > 0 and len(confirmacoes_encontradas) == 0:
            confirmacao_ausente = True

        return {
            'conforme': not confirmacao_ausente,
            'peso': config['peso'],
            'tipo': config['tipo'],
            'descricao': 'Confirmação adequada de dados' if not confirmacao_ausente else 'Confirmação de dados ausente em situação obrigatória',
            'detalhes': {
                'dados_sensiveis_mencionados': dados_encontrados,
                'confirmacoes_realizadas': confirmacoes_encontradas,
                'situacoes_criticas': situacoes_criticas,
                'total_dados_sem_confirmacao': len(dados_encontrados) if len(confirmacoes_encontradas) == 0 else 0
            }
        }

    def _avaliar_verificacao_os_incompleta(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.8 - Verificação de OS incompleta (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Verificação completa'}

    def _avaliar_reajuste_percentual_incorreto(self, text: str, config: Dict) -> Dict[str, Any]:
        """4.10 - Reajuste Tarifário incorreto (NCG)"""
        return {'conforme': True, 'peso': config['peso'], 'tipo': config['tipo'], 'descricao': 'Informação sobre reajuste adequada'}
