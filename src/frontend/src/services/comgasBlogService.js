/**
 * Serviço para fazer webscrapping do blog da Comgás
 */
class ComgasBlogService {
  constructor() {
    this.blogURL = 'https://www.querocomgas.com.br/blog';
    
    // Proxies CORS ordenados por confiabilidade
    this.corsProxies = [
      { 
        url: 'https://api.codetabs.com/v1/proxy?quest=',
        type: 'text',
        name: 'CodeTabs',
        timeout: 20000
      },
      { 
        url: 'https://corsproxy.io/?',
        type: 'text',
        name: 'CORSProxy.io',
        timeout: 15000
      },
      { 
        url: 'https://api.allorigins.win/raw?url=',
        type: 'text',
        name: 'AllOrigins Raw',
        timeout: 15000
      }
    ];
  }

  /**
   * Busca notícias do blog da Comgás
   */
  async fetchNews() {
    console.log('🔍 Buscando notícias do blog da Comgás...');
    
    for (let i = 0; i < this.corsProxies.length; i++) {
      const proxy = this.corsProxies[i];
      
      try {
        const proxyURL = proxy.url + encodeURIComponent(this.blogURL);
        console.log(`🌐 Tentando proxy ${i + 1}/${this.corsProxies.length} (${proxy.name}) para blog...`);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), proxy.timeout || 15000);
        
        const response = await fetch(proxyURL, {
          method: 'GET',
          mode: 'cors',
          credentials: 'omit',
          headers: {
            'Accept': 'text/html, */*'
          },
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        let htmlContent;
        
        // Se o proxy retorna JSON (como AllOrigins)
        if (proxy.type === 'json') {
          const jsonData = await response.json();
          htmlContent = jsonData.contents || jsonData.data || '';
        } else {
          htmlContent = await response.text();
        }

        // Valida se o HTML não está vazio
        if (!htmlContent || htmlContent.trim().length < 100) {
          throw new Error('Conteúdo HTML vazio ou muito pequeno');
        }

        // Valida se parece com HTML
        if (!htmlContent.includes('<') || !htmlContent.includes('>')) {
          throw new Error('Resposta não parece ser HTML válido');
        }

        console.log(`✅ HTML do blog obtido com sucesso (${htmlContent.length} caracteres)`);
        
        const news = this.parseHTML(htmlContent);
        
        if (news.length > 0) {
          console.log(`✅ ${news.length} notícias extraídas do blog`);
          return news;
        } else {
          console.warn('⚠️ Nenhuma notícia encontrada no HTML, tentando próximo proxy...');
          throw new Error('Nenhuma notícia encontrada no HTML');
        }

      } catch (error) {
        const errorMsg = error.name === 'AbortError' ? 'Timeout' : error.message;
        console.warn(`❌ Proxy ${i + 1} (${proxy.name}) falhou: ${errorMsg}`);
        
        // Se for o último proxy, retorna fallback
        if (i === this.corsProxies.length - 1) {
          console.warn('⚠️ Todos os proxies falharam para o blog, usando notícias de fallback');
          return this.getFallbackNews();
        }
      }
    }

    return this.getFallbackNews();
  }

  /**
   * Faz parse do HTML do blog
   */
  parseHTML(htmlContent) {
    try {
      // Cria um parser DOM
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlContent, 'text/html');
      
      const news = [];
      
      // Seletores possíveis para artigos de blog
      const articleSelectors = [
        'article',
        '.post',
        '.blog-post',
        '.entry',
        '.news-item',
        '.card',
        '.post-item',
        '.blog-item',
        '[class*="post"]',
        '[class*="article"]',
        '[class*="blog"]',
        '[class*="news"]'
      ];

      let articles = [];
      
      // Tenta encontrar artigos com diferentes seletores
      for (const selector of articleSelectors) {
        articles = doc.querySelectorAll(selector);
        if (articles.length > 0) {
          console.log(`Encontrados ${articles.length} artigos com seletor: ${selector}`);
          break;
        }
      }

      // Se não encontrou com seletores específicos, tenta busca mais genérica
      if (articles.length === 0) {
        articles = this.findArticlesGeneric(doc);
      }

      // Processa cada artigo encontrado
      console.log(`📊 Processando ${Math.min(articles.length, 10)} artigos...`);
      
      for (let i = 0; i < Math.min(articles.length, 10); i++) {
        try {
          console.log(`🔍 Processando artigo ${i + 1}/${Math.min(articles.length, 10)}`);
          const newsItem = this.extractNewsFromElement(articles[i], i);
          console.log(`📰 Artigo ${i + 1} extraído:`, newsItem ? 'SUCESSO' : 'FALHOU');
          
          if (newsItem) {
            news.push(newsItem);
            console.log(`✅ Adicionado: "${newsItem.title}"`);
          }
        } catch (error) {
          console.warn(`❌ Erro ao processar artigo ${i}:`, error);
        }
      }

      console.log(`📊 Total extraído do blog: ${news.length} notícias`);
      return news;

    } catch (error) {
      console.error('Erro no parse do HTML:', error);
      throw error;
    }
  }

  /**
   * Busca genérica por artigos quando seletores específicos falham
   */
  findArticlesGeneric(doc) {
    const potentialArticles = [];
    
    // Busca por divs com classes que podem conter artigos
    const divs = doc.querySelectorAll('div[class]');
    
    for (const div of divs) {
      const className = div.className.toLowerCase();
      const textContent = div.textContent || '';
      
      // Verifica se pode ser um artigo baseado na classe e conteúdo
      if (
        (className.includes('post') || 
         className.includes('article') || 
         className.includes('blog') ||
         className.includes('news') ||
         className.includes('entry')) &&
        textContent.length > 100 &&
        div.querySelector('h1, h2, h3, h4') // Deve ter um título
      ) {
        potentialArticles.push(div);
      }
    }
    
    console.log(`Busca genérica encontrou ${potentialArticles.length} possíveis artigos`);
    return potentialArticles;
  }

  /**
   * Extrai informações de um elemento article
   */
  extractNewsFromElement(element, index) {
    try {
      console.log(`🔍 Extraindo do elemento ${index}:`, element.tagName, element.className);
      
      // Busca título
      const title = this.extractTitle(element);
      console.log(`📝 Título extraído: "${title}"`);
      
      if (!title || title.length < 10) {
        console.log(`❌ Título inválido ou muito curto: "${title}"`);
        return null;
      }

      // Busca descrição
      const description = this.extractDescription(element);
      console.log(`📄 Descrição extraída: "${description ? description.substring(0, 50) : 'null'}..."`);
      
      // Para teste, permite descrição menor ou aceita o título como descrição se necessário
      const finalDescription = description || title || 'Descrição não disponível';
      
      if (finalDescription.length < 10) {
        console.log(`❌ Descrição muito curta: "${finalDescription}"`);
        // Não descarta mais por descrição curta, continua com o processamento
      }

      // Busca link
      const link = this.extractLink(element);
      console.log(`🔗 Link extraído: "${link}"`);

      // Busca imagem
      const imageUrl = this.extractImage(element);
      console.log(`🖼️ Imagem extraída: "${imageUrl}"`);

      // Busca data
      const date = this.extractDate(element);
      console.log(`📅 Data extraída: "${date}"`);

      // Determina categoria
      const category = this.determineCategory(title + ' ' + finalDescription);
      console.log(`🏷️ Categoria determinada: "${category}"`);

      const newsItem = {
        id: `blog-comgas-${index}-${Date.now()}`,
        title: this.cleanText(title).substring(0, 120),
        description: this.cleanText(finalDescription).substring(0, 300),
        link: link || this.blogURL,
        image_url: imageUrl,
        date: date,
        source: 'Blog Comgás',
        category: category,
        type: 'blog'
      };

      console.log(`✅ Notícia criada com sucesso:`, newsItem);
      return newsItem;

    } catch (error) {
      console.error(`❌ Erro ao extrair notícia do elemento ${index}:`, error);
      return null;
    }
  }

  /**
   * Extrai título do elemento
   */
  extractTitle(element) {
    console.log(`🔍 Buscando título no elemento:`, element.tagName, element.className);
    
    const titleSelectors = [
      // Seletores específicos para o blog da Comgás
      '.post-card__title',
      'a.post-card__title',
      '.title',
      '.post-title', 
      '.entry-title', 
      '.blog-title',
      // Seletores genéricos
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'a[title]',
      // Busca por links com texto
      'a',
      // Último recurso - qualquer elemento com texto
      '*'
    ];

    for (const selector of titleSelectors) {
      try {
        const titleElement = element.querySelector(selector);
        if (titleElement) {
          // Tenta pegar o texto ou atributo title
          let titleText = titleElement.textContent || 
                         titleElement.getAttribute('title') || 
                         titleElement.getAttribute('alt') ||
                         titleElement.innerText || '';
          
          titleText = titleText.trim();
          console.log(`🔍 Seletor "${selector}" encontrou: "${titleText}"`);
          
          // Valida se é um título válido
          if (this.isValidTitle(titleText)) {
            console.log(`✅ Título válido encontrado: "${titleText}"`);
            return titleText;
          } else {
            console.log(`❌ Título inválido: "${titleText}" (muito curto/longo ou blacklisted)`);
          }
        }
      } catch (error) {
        console.warn(`Erro ao processar seletor "${selector}":`, error);
      }
    }

    // Se não encontrou título com seletores, tenta pegar qualquer texto do elemento
    const elementText = element.textContent || element.innerText || '';
    if (elementText && elementText.trim().length >= 10) {
      const cleanText = elementText.trim().substring(0, 100);
      console.log(`🔍 Tentativa com texto do elemento: "${cleanText}"`);
      
      if (this.isValidTitle(cleanText)) {
        console.log(`✅ Texto do elemento aceito como título: "${cleanText}"`);
        return cleanText;
      }
    }

    console.log(`❌ Nenhum título encontrado para elemento:`, element.tagName, element.className);
    return null;
  }

  /**
   * Valida se um título é válido
   */
  isValidTitle(title) {
    if (!title || typeof title !== 'string') {
      return false;
    }

    const cleanTitle = title.trim();
    
    // Permite títulos menores para teste
    if (cleanTitle.length < 5 || cleanTitle.length > 300) {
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
      'ver mais',
      'posts recentes',
      'recent posts',
      'menu',
      'navegação',
      'buscar',
      'search',
      'login',
      'cadastro',
      'blog comgás',
      'blog comgas',
      'comgás blog',
      'comgas blog'
    ];

    const titleLower = cleanTitle.toLowerCase();
    
    // Verifica se o título não está na lista de inválidos
    if (invalidTitles.some(invalid => titleLower.includes(invalid))) {
      return false;
    }

    // Verifica se não é só números ou caracteres especiais
    if (/^[\d\s\-_.,!@#$%^&*()]+$/.test(cleanTitle)) {
      return false;
    }

    // Se passou em todas as validações, é válido
    return true;
  }

  /**
   * Extrai descrição do elemento
   */
  extractDescription(element) {
    const descSelectors = [
      '.excerpt', '.summary', '.description', '.content', 
      '.post-content', '.entry-content', '.blog-content',
      'p'
    ];

    for (const selector of descSelectors) {
      const descElement = element.querySelector(selector);
      if (descElement) {
        const descText = descElement.textContent || '';
        if (descText.trim().length > 30) {
          return descText.trim();
        }
      }
    }

    // Fallback: pega todo o texto do elemento
    const allText = element.textContent || '';
    const sentences = allText.split('.').filter(s => s.trim().length > 30);
    return sentences.length > 0 ? sentences[0].trim() + '.' : null;
  }

  /**
   * Extrai link do elemento
   */
  extractLink(element) {
    // Busca por links no elemento
    const linkElement = element.querySelector('a[href]');
    if (linkElement) {
      const href = linkElement.getAttribute('href');
      
      // Converte links relativos para absolutos
      if (href.startsWith('/')) {
        return 'https://www.querocomgas.com.br' + href;
      } else if (href.startsWith('http')) {
        return href;
      }
    }

    return this.blogURL; // Fallback para a página principal do blog
  }

  /**
   * Extrai imagem do elemento
   */
  extractImage(element) {
    const imgSelectors = [
      'img[src]',
      '.image img',
      '.post-image img',
      '.featured-image img'
    ];

    for (const selector of imgSelectors) {
      const imgElement = element.querySelector(selector);
      if (imgElement) {
        let src = imgElement.getAttribute('src') || imgElement.getAttribute('data-src');
        
        if (src) {
          // Converte URLs relativas para absolutas
          if (src.startsWith('/')) {
            src = 'https://www.querocomgas.com.br' + src;
          }
          
          // Verifica se é uma imagem válida
          if (this.isValidImageUrl(src)) {
            return src;
          }
        }
      }
    }

    return null;
  }

  /**
   * Verifica se é uma URL de imagem válida
   */
  isValidImageUrl(url) {
    if (!url) return false;
    
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    const lowerUrl = url.toLowerCase();
    
    return imageExtensions.some(ext => lowerUrl.includes(ext)) ||
           lowerUrl.includes('image') ||
           lowerUrl.includes('photo') ||
           lowerUrl.includes('picture');
  }

  /**
   * Extrai data do elemento
   */
  extractDate(element) {
    const dateSelectors = [
      'time[datetime]',
      '.date', '.published', '.post-date', '.entry-date',
      '[class*="date"]'
    ];

    for (const selector of dateSelectors) {
      const dateElement = element.querySelector(selector);
      if (dateElement) {
        const dateText = dateElement.getAttribute('datetime') || 
                        dateElement.textContent || '';
        
        const parsedDate = this.parseDate(dateText);
        if (parsedDate) {
          return parsedDate;
        }
      }
    }

    return new Date().toLocaleDateString('pt-BR');
  }

  /**
   * Faz parse de string de data
   */
  parseDate(dateString) {
    if (!dateString) return null;

    try {
      // Diferentes formatos de data
      const formats = [
        /(\d{4})-(\d{2})-(\d{2})/,  // YYYY-MM-DD
        /(\d{2})\/(\d{2})\/(\d{4})/, // DD/MM/YYYY
        /(\d{2})-(\d{2})-(\d{4})/   // DD-MM-YYYY
      ];

      for (const format of formats) {
        const match = dateString.match(format);
        if (match) {
          let day, month, year;
          
          if (format === formats[0]) { // YYYY-MM-DD
            [, year, month, day] = match;
          } else { // DD/MM/YYYY ou DD-MM-YYYY
            [, day, month, year] = match;
          }
          
          const date = new Date(year, month - 1, day);
          if (!isNaN(date.getTime())) {
            return date.toLocaleDateString('pt-BR');
          }
        }
      }

      // Tenta parse direto
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('pt-BR');
      }

    } catch (error) {
      console.warn('Erro ao fazer parse da data:', dateString);
    }

    return null;
  }

  /**
   * Limpa e normaliza texto
   */
  cleanText(text) {
    if (!text) return '';
    
    return text
      .replace(/\s+/g, ' ')
      .replace(/\n/g, ' ')
      .replace(/\t/g, ' ')
      .trim();
  }

  /**
   * Determina categoria baseada no conteúdo
   */
  determineCategory(content) {
    if (!content) return 'Atendimento';

    const contentLower = content.toLowerCase();
    console.log('🏷️ [Blog] Analisando categoria para:', contentLower.substring(0, 100) + '...');
    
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
        console.log(`🏷️ [Blog] Categoria "${category}" determinada pela palavra-chave: "${foundKeyword}"`);
        return category;
      }
    }

    console.log('🏷️ [Blog] Nenhuma categoria específica encontrada, usando "Atendimento" como padrão');
    return 'Atendimento';
  }

  /**
   * Retorna notícias de fallback
   */
  getFallbackNews() {
    const today = new Date().toLocaleDateString('pt-BR');
    
    return [
      {
        id: 'fallback-blog-1',
        title: 'Comgás investe em tecnologia para melhorar atendimento ao cliente',
        description: 'A empresa continua modernizando seus sistemas para oferecer um atendimento cada vez mais eficiente e personalizado aos seus clientes.',
        link: this.blogURL,
        image_url: null,
        date: today,
        source: 'Blog Comgás (Fallback)',
        category: 'Inovação',
        type: 'fallback'
      },
      {
        id: 'fallback-blog-2',
        title: 'Programa de sustentabilidade da Comgás ganha reconhecimento',
        description: 'As iniciativas ambientais da empresa são reconhecidas por organismos nacionais e internacionais por sua contribuição para um futuro mais sustentável.',
        link: this.blogURL,
        image_url: null,
        date: today,
        source: 'Blog Comgás (Fallback)',
        category: 'Sustentabilidade',
        type: 'fallback'
      },
      {
        id: 'fallback-blog-3',
        title: 'Comgás reforça medidas de segurança em toda sua rede',
        description: 'A empresa implementa novos protocolos de segurança e monitoramento para garantir a proteção de clientes e comunidades atendidas.',
        link: this.blogURL,
        image_url: null,
        date: today,
        source: 'Blog Comgás (Fallback)',
        category: 'Segurança',
        type: 'fallback'
      }
    ];
  }

  /**
   * Testa conectividade com o blog
   */
  async testConnectivity() {
    const results = [];
    
    for (const proxy of this.corsProxies) {
      try {
        const testUrl = proxy + encodeURIComponent(this.blogURL);
        const response = await fetch(testUrl, { 
          method: 'GET',
          timeout: 10000 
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

export default ComgasBlogService;