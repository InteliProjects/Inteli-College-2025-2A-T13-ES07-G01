/**
 * Serviço para buscar notícias do Google RSS diretamente no frontend
 */
class GoogleNewsService {
  constructor() {
    this.rssURL = 'https://news.google.com/rss/search?q=Comg%C3%A1s&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    
    // Proxies CORS públicos ordenados por confiabilidade
    this.corsProxies = [
      { 
        url: 'https://api.codetabs.com/v1/proxy?quest=',
        type: 'text',
        name: 'CodeTabs',
        timeout: 15000
      },
      { 
        url: 'https://corsproxy.io/?',
        type: 'text',
        name: 'CORSProxy.io',
        timeout: 10000
      },
      { 
        url: 'https://api.allorigins.win/raw?url=',
        type: 'text',
        name: 'AllOrigins Raw',
        timeout: 10000
      }
    ];
  }

  /**
   * Busca notícias do Google RSS
   */
  async fetchNews() {
    console.log('🔍 Buscando notícias do Google RSS...');
    
    for (let i = 0; i < this.corsProxies.length; i++) {
      const proxy = this.corsProxies[i];
      
      try {
        const proxyURL = proxy.url + encodeURIComponent(this.rssURL);
        console.log(`🌐 Tentando proxy ${i + 1}/${this.corsProxies.length} (${proxy.name})...`);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), proxy.timeout || 10000);
        
        const response = await fetch(proxyURL, {
          method: 'GET',
          mode: 'cors',
          credentials: 'omit',
          headers: {
            'Accept': 'application/xml, text/xml, application/rss+xml, */*'
          },
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        let xmlText;
        
        // Se o proxy retorna JSON (como AllOrigins)
        if (proxy.type === 'json') {
          const jsonData = await response.json();
          xmlText = jsonData.contents || jsonData.data || '';
        } else {
          xmlText = await response.text();
        }

        // Valida se o XML não está vazio
        if (!xmlText || xmlText.trim().length === 0) {
          throw new Error('XML vazio recebido');
        }

        // Valida se parece com XML
        if (!xmlText.trim().startsWith('<')) {
          throw new Error('Resposta não é XML válido');
        }

        console.log(`✅ XML obtido com sucesso (${xmlText.length} caracteres)`);
        
        const news = this.parseRSSFeed(xmlText);
        
        if (news.length > 0) {
          console.log(`✅ ${news.length} notícias extraídas do Google RSS`);
          return news;
        } else {
          throw new Error('Nenhuma notícia encontrada no XML');
        }

      } catch (error) {
        const errorMsg = error.name === 'AbortError' ? 'Timeout' : error.message;
        console.warn(`❌ Proxy ${i + 1} (${proxy.name}) falhou: ${errorMsg}`);
        
        // Se for o último proxy, retorna notícias de fallback
        if (i === this.corsProxies.length - 1) {
          console.warn('⚠️ Todos os proxies falharam, usando notícias de fallback');
          return this.getFallbackNews();
        }
      }
    }

    return this.getFallbackNews();
  }

  /**
   * Tenta buscar diretamente (pode falhar por CORS)
   */
  async fetchDirectly() {
    console.log('Tentando busca direta...');
    
    const response = await fetch(this.rssURL, {
      mode: 'cors',
      headers: {
        'Accept': 'application/xml, text/xml, application/rss+xml'
      }
    });

    if (!response.ok) {
      throw new Error(`Falha na busca direta: ${response.status}`);
    }

    const xmlText = await response.text();
    return this.parseRSSFeed(xmlText);
  }

  /**
   * Faz parse do feed RSS XML
   */
  parseRSSFeed(xmlText) {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
      
      // Verifica se há erros de parsing
      const parserError = xmlDoc.querySelector('parsererror');
      if (parserError) {
        throw new Error('Erro ao fazer parse do XML: ' + parserError.textContent);
      }

      const items = xmlDoc.querySelectorAll('item');
      const news = [];

      console.log(`Processando ${items.length} itens do RSS`);

      for (let i = 0; i < Math.min(items.length, 12); i++) {
        const item = items[i];
        
        try {
          const newsItem = this.parseNewsItem(item, i);
          if (newsItem) {
            news.push(newsItem);
          }
        } catch (error) {
          console.warn(`Erro ao processar item ${i}:`, error);
        }
      }

      return news;

    } catch (error) {
      console.error('Erro no parse do RSS:', error);
      throw error;
    }
  }

  /**
   * Processa um item individual do RSS
   */
  parseNewsItem(item, index) {
    const title = this.getTextContent(item, 'title');
    const link = this.getTextContent(item, 'link');
    const description = this.getTextContent(item, 'description');
    const pubDate = this.getTextContent(item, 'pubDate');
    const source = this.getTextContent(item, 'source') || 'Google News';

    // Limpa o conteúdo
    const cleanTitle = this.cleanHtmlContent(title);
    const cleanDescription = this.cleanHtmlContent(description);

    // Valida se é um título válido
    if (!this.isValidTitle(cleanTitle)) {
      return null;
    }

    const formattedDate = this.formatDate(pubDate);
    const category = this.determineCategory(cleanTitle + ' ' + cleanDescription);

    // Tenta extrair imagem da descrição (alguns RSS incluem)
    const imageUrl = this.extractImageFromDescription(description);

    return {
      id: `google-rss-${index}-${Date.now()}`,
      title: cleanTitle,
      description: cleanDescription.substring(0, 250) + (cleanDescription.length > 250 ? '...' : ''),
      link: link,
      image_url: imageUrl,
      date: formattedDate,
      source: source,
      category: category,
      type: 'google_rss'
    };
  }

  /**
   * Extrai texto de um elemento XML
   */
  getTextContent(parent, tagName) {
    const element = parent.querySelector(tagName);
    return element ? (element.textContent || element.innerText || '').trim() : '';
  }

  /**
   * Remove tags HTML e limpa texto
   */
  cleanHtmlContent(htmlString) {
    if (!htmlString) return '';
    
    // Remove tags HTML
    let cleaned = htmlString.replace(/<[^>]*>/g, '');
    
    // Remove entidades HTML
    const htmlEntities = {
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#39;': "'",
      '&nbsp;': ' ',
      '&hellip;': '...',
      '&mdash;': '—',
      '&ndash;': '–'
    };
    
    Object.entries(htmlEntities).forEach(([entity, replacement]) => {
      cleaned = cleaned.replace(new RegExp(entity, 'g'), replacement);
    });

    // Remove múltiplos espaços e quebras de linha
    cleaned = cleaned.replace(/\s+/g, ' ').trim();

    return cleaned;
  }

  /**
   * Valida se um título é válido
   */
  isValidTitle(title) {
    if (!title || title.length < 10 || title.length > 200) {
      return false;
    }

    // Lista de títulos/textos que devem ser ignorados
    const invalidTitles = [
      'últimos artigos',
      'últimas notícias',
      'mais notícias',
      'artigos relacionados',
      'leia mais',
      'saiba mais',
      'clique aqui',
      'continue lendo',
      'veja também',
      'posts recentes',
      'google news',
      'rss feed',
      'feed',
      'home',
      'início'
    ];

    const lowerTitle = title.toLowerCase();
    
    // Verifica se é um título inválido
    if (invalidTitles.some(invalid => lowerTitle.includes(invalid))) {
      return false;
    }

    // Deve ter pelo menos 3 palavras
    if (title.split(' ').length < 3) {
      return false;
    }

    // Verifica se tem palavras relacionadas à Comgás ou assuntos relevantes
    const relevantKeywords = [
      'comgás', 'gás', 'energia', 'sustentabilidade', 
      'inovação', 'segurança', 'manutenção', 'rede',
      'fornecimento', 'cliente', 'serviço', 'tubulação'
    ];

    const hasRelevantKeyword = relevantKeywords.some(keyword => 
      lowerTitle.includes(keyword)
    );

    return hasRelevantKeyword;
  }

  /**
   * Tenta extrair imagem da descrição do RSS
   */
  extractImageFromDescription(description) {
    if (!description) return null;

    // Procura por tags img na descrição
    const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/i;
    const match = description.match(imgRegex);
    
    if (match && match[1]) {
      const imageUrl = match[1];
      
      // Valida se é uma URL de imagem válida
      if (imageUrl.match(/\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i)) {
        return imageUrl;
      }
    }

    return null;
  }

  /**
   * Formata data para padrão brasileiro
   */
  formatDate(dateString) {
    if (!dateString) {
      return new Date().toLocaleDateString('pt-BR');
    }

    try {
      const date = new Date(dateString);
      
      if (isNaN(date.getTime())) {
        return new Date().toLocaleDateString('pt-BR');
      }

      return date.toLocaleDateString('pt-BR');
    } catch {
      return new Date().toLocaleDateString('pt-BR');
    }
  }

  /**
   * Determina categoria baseada no conteúdo
   */
  determineCategory(content) {
    if (!content) return 'Atendimento';

    const contentLower = content.toLowerCase();
    console.log('🏷️ Analisando categoria para:', contentLower.substring(0, 100) + '...');
    
    const categories = {
      'Sustentabilidade': [
        'sustentab', 'sustentável', 'meio ambiente', 'ambiental', 'verde', 'renovável', 
        'ecológico', 'co2', 'carbono', 'emissão', 'energia limpa', 'biogás', 'gnv',
        'impacto ambiental', 'preservação', 'natureza', 'planeta', 'monte verde',
        'jardim monte verde', 'veneza', 'campo bonito', 'obras', 'revitalização'
      ],
      'Inovação': [
        'inova', 'inovação', 'tecnologia', 'tecnológico', 'digital', 'digitalização',
        'app', 'aplicativo', 'sistema', 'smart', 'inteligente', 'automação',
        'modernização', 'transformação digital', 'iot', 'internet das coisas',
        'parceria', 'departamento de engenharia', 'produção', 'poli', 'cosan',
        'programa', 'estágio', 'bolsa-auxílio', 'universidade'
      ],
      'Segurança': [
        'segura', 'segurança', 'emergência', 'acidente', 'vazamento', 'risco', 
        'proteção', 'evacuação', 'prevenção', 'cuidado', 'alerta', 'perigo',
        'fiscalização', 'inspeção', 'monitoramento', 'vigilância', 'manutenção',
        'preventiva', 'rede', 'gás encanado', 'americana', 'infraestrutura'
      ],
      'Qualidade': [
        'qualidade', 'melhoria', 'excelência', 'padrão', 'certificação', 'iso',
        'satisfação', 'atendimento', 'serviço', 'cliente', 'consumidor',
        'eficiência', 'otimização', 'performance', 'desempenho', 'reclamam',
        'conta', 'consumo', 'frio', 'aumenta', 'nível histórico', 'clientes'
      ],
      'Responsabilidade Social': [
        'social', 'comunidade', 'responsabilidade social', 'educação', 'projeto social',
        'voluntariado', 'doação', 'cidadania', 'inclusão', 'diversidade',
        'cultura', 'esporte', 'arte', 'solidariedade', 'apoio social',
        'estágio', 'programa de estágio', 'bolsa', 'formação', 'jovens'
      ],
      'Regulamentação': [
        'procon', 'tj-sp', 'tj/sp', 'multas', 'tribunal', 'anula', 'irregularidades',
        'intimações', 'migalhas', 'consultor jurídico', 'aumento', 'queixas',
        'valor', 'conta', 'justificar', 'resolver', 'jurídico', 'legal',
        'processo', 'decisão', 'julgamento', 'r$', 'milhões'
      ],
      'Economia': [
        'economia', 'econômico', 'valor econômico', 'conta de gás', 'consumo',
        'hábitos', 'diferença', 'gás', 'estúdio folha', 'dicas', 'economia',
        'custo', 'preço', 'valor', 'orçamento', 'gastos', 'despesas'
      ]
    };

    for (const [category, keywords] of Object.entries(categories)) {
      const foundKeyword = keywords.find(keyword => contentLower.includes(keyword));
      if (foundKeyword) {
        console.log(`🏷️ Categoria "${category}" determinada pela palavra-chave: "${foundKeyword}"`);
        return category;
      }
    }

    console.log('🏷️ Nenhuma categoria específica encontrada, usando "Atendimento" como padrão');
    return 'Atendimento';
  }

  /**
   * Retorna notícias de fallback quando não consegue buscar
   */
  getFallbackNews() {
    const today = new Date().toLocaleDateString('pt-BR');
    
    return [
      {
        id: 'fallback-google-1',
        title: 'Comgás continua investindo em modernização da rede',
        description: 'A empresa mantém seu programa de modernização da infraestrutura de distribuição de gás natural na região metropolitana de São Paulo.',
        link: 'https://news.google.com/search?q=Comgás',
        image_url: null,
        date: today,
        source: 'Google News (Fallback)',
        category: 'Inovação',
        type: 'fallback'
      },
      {
        id: 'fallback-google-2',
        title: 'Programa de eficiência energética beneficia milhares de famílias',
        description: 'Iniciativa da Comgás promove o uso consciente do gás natural e redução de consumo de energia elétrica.',
        link: 'https://news.google.com/search?q=Comgás',
        image_url: null,
        date: today,
        source: 'Google News (Fallback)',
        category: 'Sustentabilidade',
        type: 'fallback'
      }
    ];
  }

  /**
   * Testa conectividade com os serviços
   */
  async testConnectivity() {
    const results = [];
    
    for (const proxy of this.corsProxies) {
      try {
        const testUrl = proxy + encodeURIComponent('https://httpbin.org/status/200');
        const response = await fetch(testUrl, { 
          method: 'GET',
          timeout: 5000 
        });
        
        results.push({
          proxy: proxy,
          status: response.ok ? 'OK' : 'FAIL',
          statusCode: response.status
        });
      } catch (error) {
        results.push({
          proxy: proxy,
          status: 'ERROR',
          error: error.message
        });
      }
    }
    
    return results;
  }
}

export default GoogleNewsService;