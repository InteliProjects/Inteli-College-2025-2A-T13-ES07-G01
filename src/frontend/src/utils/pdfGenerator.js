import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import logoImg from '../assets/logo-comgas.png';

// ========== CORES DA IDENTIDADE COMGÁS ==========
const COLORS = {
  primary: { r: 98, g: 156, b: 45 },      // Verde Comgás #629c2d
  secondary: { r: 58, g: 58, b: 58 },     // Cinza escuro #3a3a3a
  accent: { r: 255, g: 193, b: 7 },       // Amarelo destaque
  success: { r: 98, g: 156, b: 45 },      // Verde
  warning: { r: 245, g: 158, b: 11 },     // Laranja
  danger: { r: 220, g: 53, b: 69 },       // Vermelho
  lightGray: { r: 248, g: 249, b: 250 },  // Cinza muito claro
  text: { r: 33, g: 37, b: 41 },          // Texto principal
  textLight: { r: 108, g: 117, b: 125 },  // Texto secundário
  // Backgrounds coloridos
  successBg: { r: 220, g: 252, b: 231 },  // Verde claro
  warningBg: { r: 255, g: 243, b: 205 },  // Amarelo claro
  dangerBg: { r: 254, g: 226, b: 226 }    // Vermelho claro
};

// ========== ANÁLISES DETALHADAS E CONTEXTUAIS ==========

export const analyzeQualityCriteria = (label, score) => {
  const analyses = {
    'Cordialidade': {
      excellent: (s) => `Cordialidade (${s}%): Desempenho excepcional! A equipe demonstra excelente capacidade de criar rapport e conexão emocional com os clientes. Continue monitorando para manter o padrão.`,
      good: (s) => `Cordialidade (${s}%): Bom nível de cordialidade nas interações. Recomenda-se reforçar técnicas de empatia e escuta ativa em workshops trimestrais. Meta: alcançar 90% em 60 dias.`,
      adequate: (s) => `Cordialidade (${s}%): Performance adequada, porém há espaço significativo para melhoria. Implementar programa de mentoria focado em soft skills e técnicas de comunicação empática. Meta: 80% em 90 dias.`,
      attention: (s) => `Cordialidade (${s}%): ATENÇÃO NECESSÁRIA - Índice abaixo do esperado. Ação imediata: treinamento intensivo em atendimento humanizado e feedback individual semanal. Meta crítica: 70% em 30 dias.`,
      critical: (s) => `Cordialidade (${s}%): CRÍTICO - Nível preocupante que impacta diretamente a experiência do cliente. Plano de ação urgente: coaching individual, revisão de processos e acompanhamento diário. Meta emergencial: 65% em 15 dias.`
    },
    'Tempo Resposta': {
      excellent: (s) => `Tempo de Resposta (${s}%): Performance excelente! O tempo de resposta está dentro dos SLAs estabelecidos. A agilidade contribui significativamente para a satisfação do cliente.`,
      good: (s) => `Tempo de Resposta (${s}%): Bom desempenho no tempo de resposta. Recomenda-se otimizar fluxos de trabalho e implementar automações para respostas frequentes. Meta: 90% em 60 dias.`,
      adequate: (s) => `Tempo de Resposta (${s}%): Tempo de resposta aceitável, mas passível de otimização. Revisar distribuição de demandas e capacidade da equipe. Considerar expansão de FAQ e chatbot. Meta: 80% em 90 dias.`,
      attention: (s) => `Tempo de Resposta (${s}%): ATENÇÃO - Tempo de resposta comprometendo a experiência. Análise necessária: gargalos operacionais, dimensionamento de equipe e priorização de chamados. Meta: 70% em 30 dias.`,
      critical: (s) => `Tempo de Resposta (${s}%): CRÍTICO - Atrasos significativos gerando insatisfação. Intervenção imediata: redistribuição de recursos, horas extras autorizadas e revisão de prioridades. Meta emergencial: 65% em 15 dias.`
    },
    'Resolução': {
      excellent: (s) => `Resolução (${s}%): Excelente taxa de resolução! A equipe demonstra alto nível de conhecimento técnico e capacidade de solução. Documentar best practices para compartilhamento.`,
      good: (s) => `Resolução (${s}%): Boa capacidade de resolução de problemas. Recomenda-se expansão da base de conhecimento e treinamentos técnicos especializados. Meta: 90% em 60 dias.`,
      adequate: (s) => `Resolução (${s}%): Taxa de resolução adequada com potencial de melhoria. Implementar programa de capacitação técnica contínua e sistema de mentoria entre pares. Meta: 80% em 90 dias.`,
      attention: (s) => `Resolução (${s}%): ATENÇÃO - Taxa de resolução aquém do esperado. Análise de gaps de conhecimento e criação de plano de desenvolvimento técnico urgente. Meta: 70% em 30 dias.`,
      critical: (s) => `Resolução (${s}%): CRÍTICO - Baixa efetividade na resolução impactando retrabalho e custos. Auditoria completa de processos, treinamento intensivo e suporte especializado. Meta emergencial: 65% em 15 dias.`
    },
    'Clareza': {
      excellent: (s) => `Clareza (${s}%): Comunicação exemplar! As informações são transmitidas de forma cristalina, facilitando o entendimento e reduzindo retrabalho. Manter padrão de excelência.`,
      good: (s) => `Clareza (${s}%): Boa clareza na comunicação. Recomenda-se padronização de templates e glossário de termos técnicos para clientes leigos. Meta: 90% em 60 dias.`,
      adequate: (s) => `Clareza (${s}%): Clareza adequada, mas com oportunidades de aprimoramento. Investir em treinamento de comunicação assertiva e técnicas de simplificação de informações complexas. Meta: 80% em 90 dias.`,
      attention: (s) => `Clareza (${s}%): ATENÇÃO - Principal ponto de melhoria identificado. Foco imediato em treinamento de comunicação clara, uso de linguagem acessível e confirmação de entendimento. Meta: 75% em 30 dias.`,
      critical: (s) => `Clareza (${s}%): CRÍTICO - Comunicação confusa gerando mal-entendidos e escalações. Workshop emergencial de comunicação, scripts padronizados e validação obrigatória de compreensão. Meta emergencial: 65% em 15 dias.`
    }
  };

  const criterionAnalyses = analyses[label];
  if (!criterionAnalyses) {
    return { text: `${label} (${score}%): Análise não disponível.`, color: COLORS.textLight, bgColor: COLORS.lightGray };
  }

  let text, color, bgColor;
  if (score >= 90) {
    text = criterionAnalyses.excellent(score);
    color = COLORS.success;
    bgColor = COLORS.successBg;
  } else if (score >= 80) {
    text = criterionAnalyses.good(score);
    color = COLORS.success;
    bgColor = COLORS.successBg;
  } else if (score >= 70) {
    text = criterionAnalyses.adequate(score);
    color = COLORS.warning;
    bgColor = COLORS.warningBg;
  } else if (score >= 60) {
    text = criterionAnalyses.attention(score);
    color = COLORS.warning;
    bgColor = COLORS.warningBg;
  } else {
    text = criterionAnalyses.critical(score);
    color = COLORS.danger;
    bgColor = COLORS.dangerBg;
  }

  return { text, color, bgColor };
};

export const analyzeTrend = (currentValue, previousValue) => {
  const variation = ((currentValue - previousValue) / previousValue) * 100;
  let text, recommendation, color, bgColor;

  if (variation > 10) {
    text = 'Tendência Muito Positiva';
    recommendation = `A qualidade geral apresentou crescimento significativo de ${variation.toFixed(1)}%. Esse resultado excepcional indica efetividade das ações implementadas. Recomenda-se documentar as práticas bem-sucedidas e replicar para outras áreas.`;
    color = COLORS.success;
    bgColor = COLORS.successBg;
  } else if (variation > 5) {
    text = 'Tendência Positiva';
    recommendation = `Crescimento consistente de ${variation.toFixed(1)}% demonstra evolução positiva. Manter estratégias atuais e buscar oportunidades de aceleração através de benchmarking e inovação.`;
    color = COLORS.success;
    bgColor = COLORS.successBg;
  } else if (variation >= -5) {
    text = 'Tendência Estável';
    recommendation = `Variação de ${variation.toFixed(1)}% indica estabilidade. Momento oportuno para análise de potenciais melhorias e implementação de iniciativas de inovação para próximo ciclo de crescimento.`;
    color = COLORS.textLight;
    bgColor = COLORS.lightGray;
  } else if (variation >= -10) {
    text = 'Tendência Negativa';
    recommendation = `ATENÇÃO: Queda de ${Math.abs(variation).toFixed(1)}% requer investigação. Analisar causas-raiz, feedback de clientes e fatores externos. Implementar plano de recuperação em 30 dias.`;
    color = COLORS.warning;
    bgColor = COLORS.warningBg;
  } else {
    text = 'Tendência Muito Negativa';
    recommendation = `CRÍTICO: Declínio acentuado de ${Math.abs(variation).toFixed(1)}%. Ação urgente necessária: auditoria completa, reunião emergencial com liderança e plano de contingência imediato.`;
    color = COLORS.danger;
    bgColor = COLORS.dangerBg;
  }

  return { text, variation: `${variation > 0 ? '+' : ''}${variation.toFixed(1)}%`, recommendation, color, bgColor };
};

export const analyzeSentiment = (positive, neutral, negative) => {
  const total = positive + neutral + negative;
  let posPercent = 0, neutPercent = 0, negPercent = 0;
  let analysis, actionPlan, color, bgColor;

  if (total === 0) {
    analysis = 'Sem dados de sentimento disponíveis.';
    actionPlan = 'Não há registros suficientes para análise de sentimento neste período.';
    color = COLORS.textLight;
    bgColor = COLORS.lightGray;
    return {
      analysis,
      actionPlan,
      color,
      bgColor,
      distribution: '0.0% Positivo | 0.0% Neutro | 0.0% Negativo'
    };
  }

  posPercent = (positive / total) * 100;
  neutPercent = (neutral / total) * 100;
  negPercent = (negative / total) * 100;

  if (posPercent >= 75) {
    analysis = `Excelente Percepção do Cliente (${posPercent.toFixed(1)}% positivo)`;
    actionPlan = `O alto índice de sentimento positivo reflete um atendimento de qualidade excepcional. Para sustentar esse resultado:\n• Reconhecer e recompensar equipes de alto desempenho\n• Coletar e compartilhar cases de sucesso\n• Implementar programa de embaixadores internos\n• Monitorar continuamente para manter padrão de excelência`;
    color = COLORS.success;
    bgColor = COLORS.successBg;
  } else if (posPercent >= 60) {
    analysis = `Boa Percepção do Cliente (${posPercent.toFixed(1)}% positivo)`;
    actionPlan = `Nível satisfatório de aprovação com oportunidades de crescimento:\n• Analisar feedbacks neutros (${neutPercent.toFixed(1)}%) para identificar potencial de conversão\n• Implementar quick wins identificados em pesquisas de satisfação\n• Reforçar treinamentos em pontos de atenção\n• Meta: alcançar 75% de sentimento positivo em 90 dias`;
    color = COLORS.success;
    bgColor = COLORS.successBg;
  } else if (posPercent >= 45) {
    analysis = `Percepção Mista do Cliente (${posPercent.toFixed(1)}% positivo, ${negPercent.toFixed(1)}% negativo)`;
    actionPlan = `Distribuição equilibrada requer atenção estratégica:\n• Análise detalhada dos drivers de insatisfação (${negPercent.toFixed(1)}% negativo)\n• Implementar melhorias nos principais pontos críticos\n• Programa de recuperação de clientes insatisfeitos\n• Investimento em capacitação da equipe\n• Meta: reduzir sentimento negativo para <20% em 60 dias`;
    color = COLORS.warning;
    bgColor = COLORS.warningBg;
  } else if (negPercent >= 30) {
    analysis = `ATENÇÃO: Alto Índice de Insatisfação (${negPercent.toFixed(1)}% negativo)`;
    actionPlan = `Situação crítica demandando intervenção imediata:\n• Auditoria completa da jornada do cliente\n• Reunião emergencial com stakeholders\n• Implementação de task force de melhoria\n• Contato ativo com clientes detratores\n• Revisão de processos e políticas\n• Meta emergencial: reduzir negatividade para <25% em 30 dias`;
    color = COLORS.danger;
    bgColor = COLORS.dangerBg;
  } else {
    analysis = `Sentimento Predominantemente Neutro (${neutPercent.toFixed(1)}%)`;
    actionPlan = `Neutralidade indica experiência morna sem conexão emocional:\n• Implementar elementos de encantamento no atendimento\n• Personalização da experiência do cliente\n• Programa de escuta ativa e empatia\n• Diferenciais competitivos e valor agregado\n• Meta: converter neutralidade em positividade >60% em 90 dias`;
    color = COLORS.warning;
    bgColor = COLORS.warningBg;
  }

  return { analysis, actionPlan, color, bgColor, distribution: `${posPercent.toFixed(1)}% Positivo | ${neutPercent.toFixed(1)}% Neutro | ${negPercent.toFixed(1)}% Negativo` };
};

// ========== FUNÇÕES DE CAPTURA E CONVERSÃO ==========

export const captureElement = async (elementId) => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.warn(`Elemento ${elementId} não encontrado`);
    return null;
  }

  try {
    // Aguardar um pouco para garantir que o elemento está completamente renderizado
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: '#ffffff',
      logging: false,
      useCORS: true,
      allowTaint: true,
      imageTimeout: 0,
      removeContainer: true,
    });

    return {
      dataUrl: canvas.toDataURL('image/png', 1.0),
      width: canvas.width,
      height: canvas.height,
      aspectRatio: canvas.width / canvas.height
    };
  } catch (error) {
    console.error(`Erro ao capturar ${elementId}:`, error);
    return null;
  }
};

const getImageAsBase64 = (imagePath) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = imagePath;
  });
};

const formatUserName = (user) => {
  if (!user) return 'Usuário';
  if (user.username && !user.username.includes('-')) return user.username;
  if (user.email) {
    const emailName = user.email.split('@')[0];
    return emailName.charAt(0).toUpperCase() + emailName.slice(1);
  }
  if (user.name) return user.name;
  return 'Usuário';
};

// ========== GERAÇÃO DO PDF - ESTILO COMGÁS ==========

export const generateDashboardPDF = async (user = null, sentimentCounts = { positive: 0, neutral: 0, negative: 0 }, dashboardData = {}) => {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  let y = 0;

  // ===== CABEÇALHO COMGÁS =====
  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, pageWidth, 50, 'F');

  // Logo Comgás com proporção correta (2560x610 = 4.2:1)
  try {
    const logoBase64 = await getImageAsBase64(logoImg);
    const logoWidth = 50;
    const logoHeight = logoWidth / 4.2;
    pdf.addImage(logoBase64, 'PNG', margin, 15, logoWidth, logoHeight);
  } catch (error) {
    console.warn('Erro ao carregar logo:', error);
  }

  // Título e informações
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const userName = formatUserName(user);

  pdf.setTextColor(COLORS.secondary.r, COLORS.secondary.g, COLORS.secondary.b);
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Relatório de Qualidade', pageWidth - margin, 20, { align: 'right' });

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(COLORS.textLight.r, COLORS.textLight.g, COLORS.textLight.b);
  pdf.text(`${dateStr} às ${timeStr}`, pageWidth - margin, 28, { align: 'right' });
  pdf.text(`Gerado por: ${userName}`, pageWidth - margin, 34, { align: 'right' });

  // Linha verde Comgás
  pdf.setDrawColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
  pdf.setLineWidth(1);
  pdf.line(0, 50, pageWidth, 50);

  y = 60;

  // ===== SEÇÃO 1: TENDÊNCIA DE QUALIDADE =====
  pdf.setTextColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Evolução da Qualidade', margin, y);
  y += 10;

  const trendData = await captureElement('quality-trend-chart');
  if (trendData) {
    const imgWidth = contentWidth;
    const imgHeight = Math.min(imgWidth / trendData.aspectRatio, 50);
    const imgX = margin;

    // Verificar se precisa de nova página
    if (y + imgHeight > pageHeight - 40) {
      pdf.addPage();
      y = 20;
    }

    pdf.addImage(trendData.dataUrl, 'PNG', imgX, y, imgWidth, imgHeight);
    y += imgHeight + 8;

    // Análise dinâmica da tendência
    let trendText = 'Sem dados suficientes para análise da tendência.';
    if (dashboardData?.qualityTrend?.length >= 2) {
      const qt = dashboardData.qualityTrend;
      const last = qt[qt.length - 1]?.value || 0;
      const prev = qt[qt.length - 2]?.value || 0;
      const trend = analyzeTrend(last, prev);
      trendText = `Tendência: ${trend.text} (${trend.variation})\n${trend.recommendation}`;
    }
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(COLORS.text.r, COLORS.text.g, COLORS.text.b);
    const trendLines = pdf.splitTextToSize(trendText, contentWidth);
    trendLines.forEach(line => {
      if (y > pageHeight - 15) {
        pdf.addPage();
        y = 20;
      }
      pdf.text(line, margin, y);
      y += 5;
    });
  }

  // ===== SEÇÃO 2: MÉTRICAS PRINCIPAIS =====
  if (y > pageHeight - 80) {
    pdf.addPage();
    y = 20;
  }

  pdf.setTextColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Métricas Principais', margin, y);
  y += 10;

  const metricasData = await captureElement('metricas-principais');
  if (metricasData) {
    const imgWidth = contentWidth * 0.85; // 85% da largura
    const imgHeight = Math.min(imgWidth / metricasData.aspectRatio, 75); // Aumentado para 75px
    const imgX = margin + (contentWidth - imgWidth) / 2; // Centralizar

    // Verificar se precisa de nova página
    if (y + imgHeight > pageHeight - 20) {
      pdf.addPage();
      y = 20;
    }

    pdf.addImage(metricasData.dataUrl, 'PNG', imgX, y, imgWidth, imgHeight);
    y += imgHeight + 8;

    // Análise dinâmica das métricas principais
    let metricasText = '';
    if (dashboardData?.metricas?.length > 0) {
      metricasText = dashboardData.metricas.map(m => {
        const label = m.label || m.name;
        const value = m.value || m.score;
        let analysis = '';
        if (label.includes('Total Atendimentos')) {
          analysis = `Foram realizados ${value} atendimentos no período. Um volume elevado pode indicar boa demanda e engajamento dos clientes.`;
        } else if (label.includes('Score Qualidade')) {
          analysis = `A qualidade média dos atendimentos foi de ${value}%. Mantenha o foco em treinamentos e feedbacks para elevar ainda mais este índice.`;
        } else if (label.includes('Score Sentimento')) {
          analysis = `O sentimento médio dos clientes foi de ${value}%. Busque sempre encantar e superar expectativas para aumentar a satisfação.`;
        } else if (label.includes('Duração Média')) {
          analysis = `A duração média dos atendimentos foi de ${value} minutos. Atendimentos ágeis e resolutivos contribuem para uma melhor experiência.`;
        } else {
          analysis = 'Métrica personalizada. Avalie este indicador conforme os objetivos do negócio.';
        }
        return `${label}: ${analysis}`;
      }).join('\n');
    } else {
      metricasText = 'Sem dados suficientes para análise das métricas principais.';
    }
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(COLORS.text.r, COLORS.text.g, COLORS.text.b);
    const metricasLines = pdf.splitTextToSize(metricasText, contentWidth);
    metricasLines.forEach(line => {
      if (y > pageHeight - 15) {
        pdf.addPage();
        y = 20;
      }
      pdf.text(line, margin, y);
      y += 5;
    });
  }

  // ===== SEÇÃO 3: TOP 3 ATENDENTES =====
  if (y > pageHeight - 80) {
    pdf.addPage();
    y = 20;
  }

  pdf.setTextColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Top 3 Atendentes', margin, y);
  y += 10;

  const rankingData = await captureElement('ranking-atendentes');
  if (rankingData) {
    const imgWidth = contentWidth * 0.85; // 85% da largura
    const imgHeight = Math.min(imgWidth / rankingData.aspectRatio, 85); // Aumentado para 85px
    const imgX = margin + (contentWidth - imgWidth) / 2; // Centralizar

    // Verificar se precisa de nova página
    if (y + imgHeight > pageHeight - 20) {
      pdf.addPage();
      y = 20;
    }

    pdf.addImage(rankingData.dataUrl, 'PNG', imgX, y, imgWidth, imgHeight);
    y += imgHeight + 8;

    // Análise dinâmica do ranking de atendentes
    let rankingText = '';
    if (dashboardData?.rankingAtendentes?.length > 0) {
      rankingText = dashboardData.rankingAtendentes.map((a, idx) => {
        let recognition = '';
        if (idx === 0) {
          recognition = `Parabéns ${a.nome}! Destaque absoluto em qualidade (${a.avgQualidade.toFixed(1)}%) e sentimento (${a.avgSentimento.toFixed(1)}%). Continue inspirando a equipe!`;
        } else {
          recognition = `Reconhecimento para ${a.nome}: qualidade média de ${a.avgQualidade.toFixed(1)}% e sentimento médio de ${a.avgSentimento.toFixed(1)}%. Ótimo trabalho!`;
        }
        return recognition;
      }).join('\n');
    } else {
      rankingText = 'Sem dados suficientes para análise do ranking de atendentes.';
    }
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(COLORS.text.r, COLORS.text.g, COLORS.text.b);
    const rankingLines = pdf.splitTextToSize(rankingText, contentWidth);
    rankingLines.forEach(line => {
      if (y > pageHeight - 15) {
        pdf.addPage();
        y = 20;
      }
      pdf.text(line, margin, y);
      y += 5;
    });
  }

  // ===== SEÇÃO 4: SENTIMENTO =====
  if (y > pageHeight - 80) {
    pdf.addPage();
    y = 20;
  }

  pdf.setTextColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Análise de Sentimento', margin, y);
  y += 10;

  const sentimentData = await captureElement('sentiment-analysis');
  if (sentimentData) {
    const imgWidth = contentWidth * 0.85; // 85% da largura
    const imgHeight = Math.min(imgWidth / sentimentData.aspectRatio, 75); // Aumentado para 75px
    const imgX = margin + (contentWidth - imgWidth) / 2; // Centralizar

    // Verificar se precisa de nova página
    if (y + imgHeight > pageHeight - 20) {
      pdf.addPage();
      y = 20;
    }

    pdf.addImage(sentimentData.dataUrl, 'PNG', imgX, y, imgWidth, imgHeight);
    y += imgHeight + 8;
  }

  const sentimentAnalysis = analyzeSentiment(
    sentimentCounts.positive,
    sentimentCounts.neutral,
    sentimentCounts.negative
  );

  // Distribuição
  if (y > pageHeight - 60) {
    pdf.addPage();
    y = 20;
  }

  pdf.setFillColor(COLORS.lightGray.r, COLORS.lightGray.g, COLORS.lightGray.b);
  pdf.roundedRect(margin, y, contentWidth, 8, 3, 3, 'F');
  y += 5;

  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(COLORS.text.r, COLORS.text.g, COLORS.text.b);
  pdf.text(`Distribuição: ${sentimentAnalysis.distribution}`, margin + 5, y);
  y += 8;

  // Análise com cor de sinalização
  if (y > pageHeight - 50) {
    pdf.addPage();
    y = 20;
  }

  pdf.setFillColor(sentimentAnalysis.bgColor.r, sentimentAnalysis.bgColor.g, sentimentAnalysis.bgColor.b);
  pdf.roundedRect(margin, y, contentWidth, 10, 3, 3, 'F');
  y += 6;

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(sentimentAnalysis.color.r, sentimentAnalysis.color.g, sentimentAnalysis.color.b);
  pdf.text(sentimentAnalysis.analysis, margin + 5, y);
  y += 10;

  // Plano de ação
  if (y > pageHeight - 60) {
    pdf.addPage();
    y = 20;
  }

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
  pdf.text('Plano de Ação:', margin, y);
  y += 6;

  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(COLORS.text.r, COLORS.text.g, COLORS.text.b);

  const actionLines = sentimentAnalysis.actionPlan.split('\n');
  actionLines.forEach(line => {
    if (y > pageHeight - 15) {
      pdf.addPage();
      y = 20;
    }
    const wrappedLines = pdf.splitTextToSize(line, contentWidth - 5);
    wrappedLines.forEach(wrapped => {
      pdf.text(wrapped, margin, y);
      y += 4;
    });
  });

  // ===== RODAPÉ =====
  const totalPages = pdf.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);

    pdf.setDrawColor(COLORS.primary.r, COLORS.primary.g, COLORS.primary.b);
    pdf.setLineWidth(0.5);
    pdf.line(0, pageHeight - 15, pageWidth, pageHeight - 15);

    pdf.setFontSize(8);
    pdf.setTextColor(COLORS.textLight.r, COLORS.textLight.g, COLORS.textLight.b);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`Página ${i} de ${totalPages}`, pageWidth / 2, pageHeight - 8, { align: 'center' });
  }

  // Salvar PDF
  const fileName = `Relatorio_Comgas_${dateStr.replace(/\//g, '-')}_${timeStr.replace(/:/g, '-')}.pdf`;
  pdf.save(fileName);

  return fileName;
};
