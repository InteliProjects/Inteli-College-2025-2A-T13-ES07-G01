import GoogleNewsService from './googleNewsService.js';
import ComgasBlogService from './comgasBlogService.js';

/**
 * Serviço principal que combina todas as fontes de notícias
 */
class NewsScrapingService {
  constructor() {
    this.googleNewsService = new GoogleNewsService();
    this.comgasBlogService = new ComgasBlogService();
    
    // Cache em memória
    this.cache = new Map();
    this.cacheExpiry = 30 * 60 * 1000; // 30 minutos
  }

  /**
   * Busca todas as notícias de todas as fontes
   */
  async fetchAllNews(useCache = true) {
    const cacheKey = 'all_news';
    
    // Verifica cache
    if (useCache && this.hasValidCache(cacheKey)) {
      console.log('Retornando notícias do cache');
      return this.cache.get(cacheKey).data;
    }

    try {
      console.log('Buscando notícias de todas as fontes...');
      
      // Executa buscas em paralelo
      const [googleNewsResult, blogNewsResult] = await Promise.allSettled([
        this.googleNewsService.fetchNews(),
        this.comgasBlogService.fetchNews()
      ]);

      let allNews = [];

      // Processa resultado do Google News
      if (googleNewsResult.status === 'fulfilled') {
        allNews = allNews.concat(googleNewsResult.value);
        console.log(`✓ Google RSS: ${googleNewsResult.value.length} notícias`);
      } else {
        console.warn('✗ Google RSS falhou:', googleNewsResult.reason);
      }

      // Processa resultado do Blog
      if (blogNewsResult.status === 'fulfilled') {
        allNews = allNews.concat(blogNewsResult.value);
        console.log(`✓ Blog Comgás: ${blogNewsResult.value.length} notícias`);
      } else {
        console.warn('✗ Blog Comgás falhou:', blogNewsResult.reason);
      }

      // Remove duplicatas e ordena
      allNews = this.filterValidNews(allNews);
      allNews = this.removeDuplicates(allNews);
      allNews = this.sortByDate(allNews);
      
      // Limita a 20 notícias mais recentes
      allNews = allNews.slice(0, 20);

      console.log(`📰 Total: ${allNews.length} notícias únicas carregadas`);

      // Atualiza cache
      this.updateCache(cacheKey, allNews);

      return allNews;

    } catch (error) {
      console.error('Erro ao buscar todas as notícias:', error);
      return this.getFallbackNews();
    }
  }

  /**
   * Busca apenas notícias do Google RSS
   */
  async fetchGoogleNews(useCache = true) {
    const cacheKey = 'google_news';
    
    if (useCache && this.hasValidCache(cacheKey)) {
      return this.cache.get(cacheKey).data;
    }

    try {
      const news = await this.googleNewsService.fetchNews();
      this.updateCache(cacheKey, news);
      return news;
    } catch (error) {
      console.error('Erro ao buscar Google News:', error);
      return [];
    }
  }

  /**
   * Busca apenas notícias do blog
   */
  async fetchBlogNews(useCache = true) {
    const cacheKey = 'blog_news';
    
    if (useCache && this.hasValidCache(cacheKey)) {
      return this.cache.get(cacheKey).data;
    }

    try {
      const news = await this.comgasBlogService.fetchNews();
      const filteredNews = this.filterValidNews(news);
      this.updateCache(cacheKey, filteredNews);
      return filteredNews;
    } catch (error) {
      console.error('Erro ao buscar Blog News:', error);
      return [];
    }
  }

  /**
   * Busca notícias por categoria
   */
  async fetchNewsByCategory(category, useCache = true) {
    const allNews = await this.fetchAllNews(useCache);
    return allNews.filter(news => 
      news.category.toLowerCase() === category.toLowerCase()
    );
  }

  /**
   * Busca notícias com filtro de texto
   */
  async searchNews(searchTerm, useCache = true) {
    const allNews = await this.fetchAllNews(useCache);
    const term = searchTerm.toLowerCase();
    
    return allNews.filter(news =>
      news.title.toLowerCase().includes(term) ||
      news.description.toLowerCase().includes(term)
    );
  }

  /**
   * Obtém feed de notícias (formato simplificado)
   */
  async getFeed(limit = 10, useCache = true) {
    const allNews = await this.fetchAllNews(useCache);
    
    return allNews.slice(0, limit).map(news => ({
      title: news.title,
      date: news.date,
      link: news.link,
      source: news.source
    }));
  }

  /**
   * Obtém estatísticas das categorias
   */
  async getCategoryStats(useCache = true) {
    const allNews = await this.fetchAllNews(useCache);
    const stats = {};
    
    allNews.forEach(news => {
      const category = news.category;
      stats[category] = (stats[category] || 0) + 1;
    });

    return stats;
  }

  /**
   * Remove notícias duplicadas baseado no título
   */
  removeDuplicates(news) {
    const seen = new Set();
    return news.filter(item => {
      const key = this.normalizeTitle(item.title);
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  /**
   * Normaliza título para detecção de duplicatas
   */
  normalizeTitle(title) {
    return title
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove pontuação
      .replace(/\s+/g, ' ')    // Normaliza espaços
      .trim();
  }

  /**
   * Ordena notícias por data (mais recentes primeiro)
   */
  sortByDate(news) {
    return news.sort((a, b) => {
      const dateA = this.parseDate(a.date);
      const dateB = this.parseDate(b.date);
      return dateB - dateA;
    });
  }

  /**
   * Converte string de data para objeto Date
   */
  parseDate(dateString) {
    if (!dateString) return new Date(0);
    
    try {
      // Formato brasileiro DD/MM/AAAA
      if (dateString.includes('/')) {
        const [day, month, year] = dateString.split('/');
        return new Date(year, month - 1, day);
      }
      
      return new Date(dateString);
    } catch {
      return new Date(0);
    }
  }

  /**
   * Verifica se cache é válido
   */
  hasValidCache(key) {
    if (!this.cache.has(key)) return false;
    
    const cached = this.cache.get(key);
    const now = Date.now();
    
    return (now - cached.timestamp) < this.cacheExpiry;
  }

  /**
   * Atualiza cache
   */
  updateCache(key, data) {
    this.cache.set(key, {
      data: data,
      timestamp: Date.now()
    });
  }

  /**
   * Limpa cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Força atualização (limpa cache e busca novamente)
   */
  async refreshNews() {
    this.clearCache();
    return this.fetchAllNews(false);
  }

  /**
   * Notícias de fallback quando tudo falha
   */
  getFallbackNews() {
    const today = new Date().toLocaleDateString('pt-BR');
    
    return [
      {
        id: 'fallback-1',
        title: 'Comgás amplia atendimento em novas regiões',
        description: 'A empresa segue com investimentos em infraestrutura para melhorar o atendimento aos clientes.',
        link: 'https://www.querocomgas.com.br',
        image_url: null,
        date: today,
        source: 'Comgás (Fallback)',
        category: 'Atendimento',
        type: 'fallback'
      },
      {
        id: 'fallback-2',
        title: 'Programa de sustentabilidade alcança novos marcos ambientais',
        description: 'Iniciativas da Comgás promovem o uso consciente de energia e contribuem para a preservação ambiental.',
        link: 'https://www.querocomgas.com.br',
        image_url: null,
        date: today,
        source: 'Comgás (Fallback)',
        category: 'Sustentabilidade',
        type: 'fallback'
      },
      {
        id: 'fallback-3',
        title: 'Nova tecnologia digital melhora experiência do cliente',
        description: 'Aplicativo da Comgás recebe atualizações com funcionalidades inovadoras para facilitar o atendimento.',
        link: 'https://www.querocomgas.com.br',
        image_url: null,
        date: today,
        source: 'Comgás (Fallback)',
        category: 'Inovação',
        type: 'fallback'
      },
      {
        id: 'fallback-4',
        title: 'Inspeções de segurança garantem qualidade do fornecimento',
        description: 'Equipe técnica realiza monitoramento contínuo da rede para assegurar operação segura.',
        link: 'https://www.querocomgas.com.br',
        image_url: null,
        date: today,
        source: 'Comgás (Fallback)',
        category: 'Segurança',
        type: 'fallback'
      },
      {
        id: 'fallback-5',
        title: 'Certificação de qualidade reconhece excelência nos serviços',
        description: 'Comgás recebe reconhecimento por manter altos padrões de qualidade no atendimento.',
        link: 'https://www.querocomgas.com.br',
        image_url: null,
        date: today,
        source: 'Comgás (Fallback)',
        category: 'Qualidade',
        type: 'fallback'
      },
      {
        id: 'fallback-6',
        title: 'Projeto social leva educação para comunidades locais',
        description: 'Iniciativa da Comgás promove capacitação e cidadania em parceria com organizações sociais.',
        link: 'https://www.querocomgas.com.br',
        image_url: null,
        date: today,
        source: 'Comgás (Fallback)',
        category: 'Responsabilidade Social',
        type: 'fallback'
      }
    ];
  }

  /**
   * Formata notícias para o componente frontend
   */
  formatForFrontend(news) {
    return news.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      image: this.getValidImage(item.image_url, item.category),
      imageAlt: `Imagem da notícia: ${item.title}`,
      date: item.date,
      link: item.link,
      source: item.source,
      category: item.category,
      type: item.type,
      onClick: () => {
        if (item.link && item.link !== '#') {
          window.open(item.link, '_blank', 'noopener,noreferrer');
        }
      }
    }));
  }

  /**
   * Retorna uma imagem válida ou fallback
   */
  getValidImage(imageUrl, category) {
    // Se tem URL de imagem, tenta usar
    if (imageUrl && this.isValidImageUrl(imageUrl)) {
      return imageUrl;
    }
    
    // Senão, usa imagem padrão da categoria
    return this.getDefaultImage(category);
  }

  /**
   * Verifica se é uma URL de imagem válida
   */
  isValidImageUrl(url) {
    if (!url || typeof url !== 'string') return false;
    
    // Verifica se é uma URL válida
    try {
      new URL(url);
    } catch {
      return false;
    }

    // Verifica extensão de imagem
    const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i;
    return imageExtensions.test(url);
  }

  /**
   * Retorna imagem padrão baseada na categoria
   */
  getDefaultImage(category) {
    // Primeiro tenta usar uma imagem SVG inline para garantir que funcione
    const createSvgImage = (backgroundColor, textColor, text) => {
      const svg = `
        <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="200" fill="${backgroundColor}"/>
          <text x="150" y="100" font-family="Arial, sans-serif" font-size="16" font-weight="bold" 
                text-anchor="middle" dominant-baseline="middle" fill="${textColor}">
            ${text}
          </text>
        </svg>
      `;
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    };

    const categoryImages = {
      'Atendimento': createSvgImage('#0066cc', '#ffffff', 'Atendimento Comgás'),
      'Qualidade': createSvgImage('#28a745', '#ffffff', 'Qualidade Comgás'),
      'Sustentabilidade': createSvgImage('#20c997', '#ffffff', 'Sustentabilidade'),
      'Inovação': createSvgImage('#ffc107', '#000000', 'Inovação Comgás'),
      'Segurança': createSvgImage('#dc3545', '#ffffff', 'Segurança Comgás'),
      'Responsabilidade Social': createSvgImage('#6f42c1', '#ffffff', 'Resp. Social')
    };

    return categoryImages[category] || createSvgImage('#6c757d', '#ffffff', 'Notícia Comgás');
  }

  /**
   * Formata feed para o componente frontend
   */
  formatFeedForFrontend(feedItems) {
    return feedItems.map(item => ({
      title: item.title,
      date: item.date,
      link: item.link,
      onClick: () => {
        if (item.link && item.link !== '#') {
          window.open(item.link, '_blank', 'noopener,noreferrer');
        }
      }
    }));
  }

  /**
   * Testa conectividade com todas as fontes
   */
  async testConnectivity() {
    console.log('Testando conectividade...');
    
    const [googleTest, blogTest] = await Promise.allSettled([
      this.googleNewsService.testConnectivity(),
      this.comgasBlogService.testConnectivity()
    ]);

    return {
      google: googleTest.status === 'fulfilled' ? googleTest.value : { error: googleTest.reason },
      blog: blogTest.status === 'fulfilled' ? blogTest.value : { error: blogTest.reason }
    };
  }

  /**
   * Filtra notícias inválidas ou indesejadas
   */
  filterValidNews(news) {
    const invalidTitles = [
      'blog comgás',
      'blog comgas',
      'comgás blog',
      'comgas blog'
    ];

    return news.filter(item => {
      if (!item || !item.title) {
        return false;
      }

      const titleLower = item.title.toLowerCase().trim();
      
      // Verifica se o título não está na lista de inválidos
      if (invalidTitles.some(invalid => titleLower === invalid || titleLower.includes(invalid))) {
        console.log(`🚫 Notícia filtrada: "${item.title}"`);
        return false;
      }

      // Verifica se a descrição também não é inválida
      if (item.description) {
        const descLower = item.description.toLowerCase().trim();
        if (invalidTitles.some(invalid => descLower === invalid || descLower.includes(invalid))) {
          console.log(`🚫 Notícia filtrada por descrição: "${item.title}"`);
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Diagnóstico do sistema
   */
  async diagnose() {
    const connectivity = await this.testConnectivity();
    const cacheInfo = {
      entries: this.cache.size,
      keys: Array.from(this.cache.keys())
    };

    return {
      connectivity,
      cache: cacheInfo,
      timestamp: new Date().toISOString()
    };
  }
}

// Exporta instância singleton
export default new NewsScrapingService();