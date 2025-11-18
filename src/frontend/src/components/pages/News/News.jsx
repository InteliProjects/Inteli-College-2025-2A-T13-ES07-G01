import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";
import { useKeyboardNavigation } from "../../../hooks/useKeyboardNavigation";
import {
  LayoutDashboard,
  Users,
  Bell,
  Upload as UploadIcon,
  Menu,
} from "lucide-react";
import Sidebar from "../../common/Sidebar";
import Header from "../../common/Header";
import SearchInput from "../../common/SearchInput";
import FilterButton from "../../common/FilterButton";
import NewsCard from "../../common/NewsCard";
import NewsFeed from "../../common/NewsFeed";
import CategoryItem from "../../common/CategoryItem";
import Pagination from "../../common/Pagination";
import styles from "./News.module.css";
import noticiaImg1 from "../../../assets/fundonoticia1.png";
import loginBgImg from "../../../assets/Loginbg.jpg";
import newsScrapingService from "../../../services/newsScrapingService.js";

function News() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  
  // Refs para navegação
  const searchInputRef = useRef(null);
  const filterButtonRef = useRef(null);

  // estado da sidebar
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);
  const [isOpen, setIsOpen] = useState(typeof window !== 'undefined' ? window.innerWidth > 768 : true);
  const [collapsed, setCollapsed] = useState(false);

  // Estados para filtros e busca
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({ category: null });
  const [allNewsCache, setAllNewsCache] = useState([]);

  // Estados para as notícias
  const [newsList, setNewsList] = useState([]);
  const [feedItems, setFeedItems] = useState([]);
  const [fixedFeedItems, setFixedFeedItems] = useState([]); // Feed fixo que nunca muda
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [forceUpdate, setForceUpdate] = useState(0);

  // Estados para paginação
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);
  const [totalPages, setTotalPages] = useState(1);
  
  // Configuração de navegação por teclado
  useKeyboardNavigation({
    onEscape: () => {
      if (isOpen && isMobile) {
        setIsOpen(false);
      }
    },
    onArrowLeft: () => {
      if (currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    },
    onArrowRight: () => {
      if (currentPage < totalPages) {
        setCurrentPage(currentPage + 1);
      }
    },
    shortcuts: {
      's': () => searchInputRef.current?.focus(),
      'f': () => filterButtonRef.current?.click(),
      'm': () => !isMobile && setIsOpen(!isOpen),
      'd': () => navigate('/dashboard'),
      'a': () => navigate('/atendimentos'),
      'u': () => navigate('/upload'),
    },
  });

  // Função de logout
  const handleLogout = async () => {
    try {
      const result = await logout();
      if (result.success) {
        console.log('✅ Logout realizado com sucesso!');
        navigate('/login');
      } else {
        console.error('❌ Erro no logout:', result.error);
        alert('Erro ao fazer logout. Tente novamente.');
      }
    } catch (error) {
      console.error('❌ Erro inesperado no logout:', error);
      alert('Erro inesperado. Tente novamente.');
    }
  };

  const handleSignOut = () => navigate("/login");

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Função para criar um feed fixo altamente diversificado - chamada apenas no carregamento inicial
  const createFixedDiversifiedFeed = (allNews) => {
    if (!allNews.length) return [];
    
    console.log('🎯 Criando feed fixo altamente diversificado...');
    
    // Agrupa notícias por características para máxima diversificação
    const newsByCategory = {};
    const newsBySource = {};
    const newsByKeywords = {};
    
    allNews.forEach((news, index) => {
      // Agrupa por categoria
      const category = news.category || 'Sem categoria';
      if (!newsByCategory[category]) newsByCategory[category] = [];
      newsByCategory[category].push({ ...news, originalIndex: index });
      
      // Agrupa por fonte
      const source = news.link && news.link.includes('news.google.com') ? 'Google News' :
                     news.link && news.link.includes('comgas.com.br') ? 'Blog Comgás' : 'Outras';
      if (!newsBySource[source]) newsBySource[source] = [];
      newsBySource[source].push({ ...news, originalIndex: index });
      
      // Agrupa por palavras-chave principais do título
      if (news.title) {
        const mainKeywords = news.title.toLowerCase()
          .replace(/[^\w\s]/g, ' ')
          .split(/\s+/)
          .filter(word => word.length > 4)
          .filter(word => !['comgas', 'noticias', 'sobre', 'para', 'pela', 'pelo', 'como', 'mais', 'seus', 'suas', 'após', 'durante', 'empresa', 'servico'].includes(word))
          .slice(0, 2); // Pega apenas as 2 palavras mais relevantes
        
        mainKeywords.forEach(keyword => {
          if (!newsByKeywords[keyword]) newsByKeywords[keyword] = [];
          newsByKeywords[keyword].push({ ...news, originalIndex: index, keyword });
        });
      }
    });
    
    console.log('📊 Agrupamentos criados:', {
      categorias: Object.keys(newsByCategory).length,
      fontes: Object.keys(newsBySource).length,
      palavrasChave: Object.keys(newsByKeywords).length
    });
    
    // Estratégia de seleção para máxima diversidade
    const selectedNews = [];
    const usedIndices = new Set();
    
    // 1. Pega 1 notícia de cada categoria (máximo 4 categorias)
    const categories = Object.keys(newsByCategory).slice(0, 4);
    categories.forEach(category => {
      const categoryNews = newsByCategory[category].filter(n => !usedIndices.has(n.originalIndex));
      if (categoryNews.length > 0) {
        const selected = categoryNews[Math.floor(Math.random() * categoryNews.length)];
        selectedNews.push(selected);
        usedIndices.add(selected.originalIndex);
        console.log(`📂 Categoria "${category}": selecionada "${selected.title?.substring(0, 30)}..."`);
      }
    });
    
    // 2. Pega 2 notícias de cada fonte diferente (máximo 3 fontes)
    const sources = Object.keys(newsBySource);
    sources.forEach(source => {
      const sourceNews = newsBySource[source]
        .filter(n => !usedIndices.has(n.originalIndex))
        .slice(0, 2);
      sourceNews.forEach(news => {
        if (selectedNews.length < 8) {
          selectedNews.push(news);
          usedIndices.add(news.originalIndex);
          console.log(`🔗 Fonte "${source}": selecionada "${news.title?.substring(0, 30)}..."`);
        }
      });
    });
    
    // 3. Pega notícias com palavras-chave únicas para completar
    const uniqueKeywords = Object.keys(newsByKeywords).filter(keyword => 
      newsByKeywords[keyword].length === 1 // Palavras-chave que aparecem em apenas 1 notícia
    ).slice(0, 10);
    
    uniqueKeywords.forEach(keyword => {
      if (selectedNews.length < 10) {
        const keywordNews = newsByKeywords[keyword].filter(n => !usedIndices.has(n.originalIndex));
        if (keywordNews.length > 0) {
          const selected = keywordNews[0];
          selectedNews.push(selected);
          usedIndices.add(selected.originalIndex);
          console.log(`🔍 Palavra única "${keyword}": selecionada "${selected.title?.substring(0, 30)}..."`);
        }
      }
    });
    
    // 4. Completa com notícias mais antigas/recentes para diversidade temporal
    if (selectedNews.length < 10) {
      const remainingNews = allNews
        .map((news, index) => ({ ...news, originalIndex: index }))
        .filter(n => !usedIndices.has(n.originalIndex))
        .sort(() => Math.random() - 0.5) // Embaralha
        .slice(0, 10 - selectedNews.length);
      
      selectedNews.push(...remainingNews);
      console.log(`⏰ Adicionadas ${remainingNews.length} notícias aleatórias para completar`);
    }
    
    console.log(`✅ Feed fixo criado: ${selectedNews.length} notícias altamente diversificadas`);
    
    // Formata para o frontend
    const formattedFeed = newsScrapingService.formatFeedForFrontend(
      selectedNews.slice(0, 10).map(news => ({
        title: news.title,
        date: news.date,
        link: news.link
      }))
    );
    
    return formattedFeed;
  };

  // Função para atualizar categorias com base nas notícias atuais
  const updateCategories = (newsToAnalyze = allNewsCache) => {
    if (!newsToAnalyze || newsToAnalyze.length === 0) return;

    console.log('🔄 Atualizando categorias baseado em', newsToAnalyze.length, 'notícias');

    // Conta todas as categorias presentes nas notícias
    const categoryStats = {};
    newsToAnalyze.forEach(news => {
      const category = news.category;
      if (category) {
        categoryStats[category] = (categoryStats[category] || 0) + 1;
      }
    });

    console.log('📊 Estatísticas de categorias encontradas:', categoryStats);

    // Mapeamento de ícones para categorias conhecidas
    const iconMapping = {
      'Atendimento': '🧑‍💼',
      'Qualidade': '✅',
      'Sustentabilidade': '🌱',
      'Inovação': '💡',
      'Segurança': '🛡️',
      'Responsabilidade Social': '🤝',
      'Geral': '📰',
      'Corporativo': '🏢',
      'Meio Ambiente': '🌍',
      'Tecnologia': '💻',
      'Energia': '⚡',
      'Regulamentação': '📋'
    };

    // Cria lista de categorias com contadores reais
    const formattedCategories = Object.entries(categoryStats).map(([category, count]) => ({
      icon: iconMapping[category] || '📌', // Ícone padrão para categorias não mapeadas
      label: category,
      count: count
    })).sort((a, b) => b.count - a.count); // Ordena por quantidade (maior primeiro)

    console.log('📂 Categorias formatadas:', formattedCategories);
    setCategories(formattedCategories);
  };

  // Carrega as notícias quando o componente é montado
  useEffect(() => {
    loadNews();
  }, []);

  // Efeito para aplicar filtros quando searchValue ou selectedFilters mudarem
  useEffect(() => {
    console.log('🔄 useEffect disparado:', { 
      allNewsCacheLength: allNewsCache.length, 
      selectedFilters, 
      searchValue 
    });
    
    // Reseta para primeira página quando busca ou filtros mudarem
    if (currentPage !== 1) {
      setCurrentPage(1);
      return; // Retorna para que seja chamado novamente com página 1
    }
    
    if (allNewsCache.length > 0) {
      applyFilters();
    } else {
      console.log('⚠️ Cache vazio, pulando aplicação de filtros');
    }
  }, [searchValue, selectedFilters]);

  // Efeito separado para aplicar filtros quando o cache de notícias for carregado
  useEffect(() => {
    if (allNewsCache.length > 0) {
      console.log('📰 Cache carregado, aplicando filtros iniciais...');
      applyFilters();
    }
  }, [allNewsCache.length]); // Usa apenas o length para evitar loops

  // Efeito separado para paginação
  useEffect(() => {
    if (allNewsCache.length > 0) {
      console.log(`📄 Página alterada para ${currentPage}, reaplicando filtros...`);
      applyFilters();
    }
  }, [currentPage]); // Reaplica filtros quando a página muda

  // menu com navegação
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      active: false,
      onClick: () => navigate("/dashboard"),
    },
    {
      id: "atendimentos",
      label: "Atendimentos",
      icon: <Users size={20} />,
      active: false,
      onClick: () => navigate("/atendimentos"),
    },
    {
      id: "noticias",
      label: "Notícias",
      icon: <Bell size={20} />,
      active: true,
      onClick: () => {},
    },
    {
      id: "upload",
      label: "Upload",
      icon: <UploadIcon size={20} />,
      active: false,
      onClick: () => navigate("/upload"),
    },
  ];

  // Filtros exemplo - ajuste conforme necessário
  const filters = [
    {
      key: "category",
      label: "Categoria",
      options: [
        { value: "atendimento", label: "Atendimento" },
        { value: "qualidade", label: "Qualidade" },
        { value: "sustentabilidade", label: "Sustentabilidade" },
        { value: "inovação", label: "Inovação" },
        { value: "segurança", label: "Segurança" },
        { value: "responsabilidade social", label: "Responsabilidade Social" },
        { value: "regulamentação", label: "Regulamentação" },
        { value: "economia", label: "Economia" },
        { value: "expansão", label: "Expansão" },
      ],
    },
  ];

  // layout do main conforme sidebar, com marginTop para header fixo
  const mainClass = !isOpen
    ? "mainFullWidth"
    : collapsed
      ? "mainWithSidebarCollapsed"
      : "mainWithSidebar";

  const mainStyle = {
    marginLeft: (typeof window !== 'undefined' && window.innerWidth <= 768) ? "0" : (isOpen ? (collapsed ? "70px" : "280px") : "0"),
    marginTop: "100px", // espaço natural para header fixo
    padding: (typeof window !== 'undefined' && window.innerWidth <= 768) ? "1rem" : "2rem",
    minHeight: "calc(100vh - 100px)",
    backgroundColor: "#f9fafb",
    transition: "margin-left 0.3s ease",
  };

  // Fecha a sidebar automaticamente em telas pequenas; abre em desktop
  // Alterna apenas ao cruzar o breakpoint para evitar flicker
  useEffect(() => {
    let wasMobile = window.innerWidth <= 768;
    setIsMobile(wasMobile);
    const handleResize = () => {
      const nowMobile = window.innerWidth <= 768;
      setIsMobile(nowMobile);
      if (nowMobile !== wasMobile) {
        setIsOpen(!nowMobile);
        wasMobile = nowMobile;
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Função para aplicar filtros de busca e categoria
  const applyFilters = async (customFilters = null, customSearch = null) => {
    try {
      const activeFilters = customFilters || selectedFilters;
      const activeSearch = customSearch !== null ? customSearch : searchValue;
      
      console.log('🔍 Aplicando filtros:', { 
        search: activeSearch, 
        filters: activeFilters,
        cache_size: allNewsCache.length
      });
      
      let filteredNews = [...allNewsCache];

      // Aplica filtro de busca
      if (activeSearch && activeSearch.trim()) {
        const searchTerm = activeSearch.toLowerCase();
        filteredNews = filteredNews.filter(news =>
          news.title.toLowerCase().includes(searchTerm) ||
          news.description.toLowerCase().includes(searchTerm)
        );
        console.log(`🔎 Após filtro de busca "${searchTerm}": ${filteredNews.length} notícias`);
      }

      // Aplica filtro de categoria APENAS se houver filtro selecionado
      if (activeFilters.category && activeFilters.category !== null) {
        console.log('🏷️ Aplicando filtro de categoria:', activeFilters.category);
        console.log('🏷️ Categorias disponíveis nas notícias:', [...new Set(allNewsCache.map(n => n.category))]);
        
        const beforeCount = filteredNews.length;
        const selectedCategory = activeFilters.category.toLowerCase().trim();
        
        filteredNews = filteredNews.filter(news => {
          // Normaliza categoria da notícia para comparação
          const newsCategory = news.category.toLowerCase().trim();
          
          console.log(`🔍 Comparando: "${newsCategory}" com "${selectedCategory}"`);
          
          const matchesFilter = newsCategory === selectedCategory;
          
          if (matchesFilter) {
            console.log(`✅ MATCH: "${news.title.substring(0, 30)}..." - categoria: "${newsCategory}"`);
          }
          
          return matchesFilter;
        });
        console.log(`🏷️ Filtro categoria: ${beforeCount} → ${filteredNews.length} notícias`);
      } else {
        console.log('🏷️ Nenhum filtro de categoria ativo - mostrando todas as notícias');
      }

      // Calcula paginação
      const totalItems = filteredNews.length;
      const totalPgs = Math.ceil(totalItems / itemsPerPage);
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      
      // Atualiza total de páginas
      setTotalPages(totalPgs);
      
      // Se a página atual for maior que o total de páginas, volta para a primeira
      if (currentPage > totalPgs && totalPgs > 0) {
        setCurrentPage(1);
        return; // Retorna para que o useEffect seja chamado novamente
      }

      // Aplica paginação
      const paginatedNews = filteredNews.slice(startIndex, endIndex);

      console.log(`✅ Paginação aplicada: página ${currentPage}/${totalPgs}, ${paginatedNews.length} de ${totalItems} notícias exibidas`);

      // Atualiza APENAS a lista principal - o feed permanece sempre fixo
      const formattedNews = newsScrapingService.formatForFrontend(paginatedNews);
      setNewsList([...formattedNews]); // Spread para forçar novo array
      
      // Atualiza categorias com base nas notícias filtradas para mostrar contadores corretos
      updateCategories(filteredNews);
      
      console.log(`🔒 Feed mantido FIXO - não é alterado por filtros, busca ou paginação`);
      
      // Se não há notícias após filtros, mas há notícias no cache, mostra mensagem
      if (formattedNews.length === 0 && allNewsCache.length > 0) {
        console.log('⚠️ Nenhuma notícia encontrada com os filtros aplicados');
      }
    } catch (error) {
      console.error('Erro ao aplicar filtros:', error);
    }
  };

  // Função para carregar todas as notícias
  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log('🔄 Carregando notícias...');

      // Carrega notícias de todas as fontes
      const allNews = await newsScrapingService.fetchAllNews();

      console.log('✅ Notícias carregadas:', allNews.length);

      // Armazena cache para filtros
      setAllNewsCache(allNews);

      // Formata para o frontend
      const mainNews = allNews.slice(0, 8);
      const formattedNews = newsScrapingService.formatForFrontend(mainNews);
      
      // Cria feed fixo altamente diversificado - APENAS uma vez no carregamento inicial
      const fixedFeed = createFixedDiversifiedFeed(allNews);

      console.log('🎨 Notícias principais (1-8):', formattedNews.length, 'itens');
      console.log('� Feed FIXO criado:', fixedFeed.length, 'itens - nunca mais será alterado');



      setNewsList(formattedNews);
      setFixedFeedItems(fixedFeed); // Define o feed fixo apenas uma vez
      setFeedItems(fixedFeed); // Usa o feed fixo
      
      // Atualiza categorias dinamicamente
      updateCategories(allNews);

      console.log('✅ Interface atualizada com sucesso');

    } catch (err) {
      console.error('❌ Erro ao carregar notícias:', err);
      setError('Erro ao carregar notícias. Verifique sua conexão e tente novamente.');
      
      // Usa dados de fallback
      const fallbackNews = newsScrapingService.getFallbackNews();
      const mainFallback = fallbackNews.slice(0, Math.min(8, fallbackNews.length));
      const formattedFallback = newsScrapingService.formatForFrontend(mainFallback);
      
      // Cria feed fixo diversificado com dados de fallback
      const fallbackFixedFeed = createFixedDiversifiedFeed(fallbackNews);
      
      setAllNewsCache(fallbackNews);
      setNewsList(formattedFallback);
      setFixedFeedItems(fallbackFixedFeed);
      setFeedItems(fallbackFixedFeed);
      
      // Atualiza categorias com dados de fallback
      updateCategories(fallbackNews);
      
    } finally {
      setLoading(false);
    }
  };

  // Função para forçar atualização
  const refreshNews = async () => {
    setLoading(true);
    setCurrentPage(1); // Reseta para primeira página
    try {
      console.log('🔄 Forçando atualização...');
      const freshNews = await newsScrapingService.refreshNews();
      setAllNewsCache(freshNews);
      
      // Recria o feed fixo apenas na atualização manual
      const newFixedFeed = createFixedDiversifiedFeed(freshNews);
      setFixedFeedItems(newFixedFeed);
      setFeedItems(newFixedFeed);
      
      // Atualiza categorias com as novas notícias
      updateCategories(freshNews);
      
      // Aplica filtros apenas para atualizar newsList
      applyFilters();
      
      console.log('✅ Atualização forçada concluída - novo feed fixo criado');
    } catch (error) {
      console.error('❌ Erro na atualização forçada:', error);
      setError('Erro ao atualizar notícias');
    } finally {
      setLoading(false);
    }
  };




  // Resetar página quando filtros mudarem
  const handleFiltersChange = (newFilters) => {
    console.log('🔄 FilterButton alterando filtros:', { 
      antes: selectedFilters, 
      depois: newFilters,
      categorias_disponiveis: [...new Set(allNewsCache.map(n => n.category))]
    });
    
    setSelectedFilters(newFilters);
    setCurrentPage(1); // Reseta para primeira página
    
    // Aplica filtros imediatamente com os novos filtros
    if (allNewsCache.length > 0) {
      applyFilters(newFilters);
    }
  };

  return (
    <div className={styles.page}>
      {/* Botão flutuante de menu para mobile */}
      {isMobile && !isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: "2rem",
            right: "1.5rem",
            zIndex: 1001,
            background: "#003366",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "56px",
            height: "56px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(0, 51, 102, 0.4)",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#002244";
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#003366";
            e.currentTarget.style.transform = "scale(1)";
          }}
          aria-label="Abrir menu"
        >
          <Menu size={24} />
        </button>
      )}

      {/* Sidebar com z-index alto */}
      <div style={{ position: "relative", zIndex: 1000 }}>
        <Sidebar
          isOpen={isOpen}
          activeItem="noticias"
          menuItems={menuItems}
          onToggle={setIsOpen}
          onCollapse={setCollapsed}
        />
      </div>

      {/* Header com z-index menor que a sidebar */}
      <div style={{ position: "relative", zIndex: 999 }}>
        <Header
          title="Feed de Notícias"
          sidebarOpen={isOpen}
          sidebarCollapsed={collapsed}
          onLogout={handleLogout}
          user={user}
        />
      </div>

      <main 
        style={mainStyle} 
        className={`${styles.content} ${mainClass}`}
        role="main"
        aria-label="Conteúdo principal de notícias"
      >
        {/* Barra de pesquisa e filtro */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
            gap: "1rem",
            position: "relative",
            overflow: "visible",
          }}
          role="search"
          aria-label="Pesquisa e filtros de notícias"
        >
          <SearchInput
            ref={searchInputRef}
            placeholder="Pesquisar notícias..."
            value={searchValue}
            onChange={setSearchValue}
          />
          
          {/* Indicador de filtros ativos */}
          {(selectedFilters.category && selectedFilters.category !== null) && (
            <div style={{
              padding: '4px 8px',
              backgroundColor: '#e3f2fd',
              border: '1px solid #2196f3',
              borderRadius: '4px',
              fontSize: '12px',
              color: '#1976d2'
            }}>
              🔍 Filtrado: {selectedFilters.category} ({newsList.length} notícias)
            </div>
          )}
          
          <div style={{ 
            display: 'flex', 
            gap: '10px', 
            alignItems: 'center',
            position: 'relative',
            overflow: 'visible'
          }}>
            <button 
              onClick={refreshNews}
              disabled={loading}
              style={{
                padding: '8px 16px',
                backgroundColor: '#0066cc',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '14px'
              }}
            >
              {loading ? 'Carregando...' : '🔄 Atualizar'}
            </button>
            <FilterButton
              label="Filtros"
              filters={filters}
              selectedFilters={selectedFilters}
              onFiltersChange={handleFiltersChange}
              multiSelect={false}
              clearable={true}
              maxHeight="500px"
            />
          </div>
        </div>

        <div className={styles.mainContent}>
          {/* Coluna da esquerda: lista de notícias */}
          <div className={styles.leftColumn}>
            {loading && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                <p>🔄 Carregando notícias...</p>
              </div>
            )}
            
            {error && (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#dc3545', backgroundColor: '#f8d7da', borderRadius: '4px', marginBottom: '1rem' }}>
                <p>❌ {error}</p>
              </div>
            )}
            
            {!loading && !error && newsList.length === 0 && (
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '3rem 2rem',
                backgroundColor: '#f8f9fa',
                border: '2px dashed #dee2e6',
                borderRadius: '12px',
                margin: '2rem 0'
              }}>
                {allNewsCache.length > 0 ? (
                  <>
                    {/* Ícone e título principal */}
                    <div style={{
                      fontSize: '3rem',
                      marginBottom: '1rem'
                    }}>
                      🔍
                    </div>
                    
                    <h3 style={{
                      color: '#495057',
                      fontSize: '1.5rem',
                      fontWeight: '600',
                      margin: '0 0 1rem 0',
                      textAlign: 'center'
                    }}>
                      Nenhuma notícia encontrada
                    </h3>
                    
                    <p style={{
                      color: '#6c757d',
                      fontSize: '1rem',
                      margin: '0 0 1.5rem 0',
                      textAlign: 'center',
                      lineHeight: '1.5'
                    }}>
                      Não encontramos notícias que correspondam aos seus critérios de busca.
                    </p>

                    {/* Informações dos filtros ativos */}
                    <div style={{
                      backgroundColor: 'white',
                      padding: '1rem 1.5rem',
                      borderRadius: '8px',
                      border: '1px solid #e9ecef',
                      marginBottom: '1.5rem',
                      width: '100%',
                      maxWidth: '400px'
                    }}>
                      <div style={{ fontSize: '0.9rem', color: '#495057' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                          <span style={{ fontWeight: '500' }}>📊 Filtros ativos:</span>
                          <span style={{ color: '#28a745', fontWeight: '600' }}>{allNewsCache.length} notícias disponíveis</span>
                        </div>
                        
                        {selectedFilters.category && (
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>🏷️ Categoria:</span>
                            <span style={{ 
                              backgroundColor: '#e3f2fd', 
                              padding: '2px 8px', 
                              borderRadius: '4px',
                              color: '#1976d2',
                              fontSize: '0.85rem',
                              fontWeight: '500'
                            }}>
                              {selectedFilters.category}
                            </span>
                          </div>
                        )}
                        
                        {searchValue && searchValue.trim() && (
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span>🔎 Busca:</span>
                            <span style={{ 
                              backgroundColor: '#fff3cd', 
                              padding: '2px 8px', 
                              borderRadius: '4px',
                              color: '#856404',
                              fontSize: '0.85rem',
                              fontWeight: '500'
                            }}>
                              "{searchValue}"
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Sugestões */}
                    <div style={{
                      backgroundColor: '#e7f3ff',
                      padding: '1rem',
                      borderRadius: '8px',
                      marginBottom: '1.5rem',
                      width: '100%',
                      maxWidth: '400px',
                      border: '1px solid #bee5eb'
                    }}>
                      <h4 style={{
                        color: '#0c5460',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        margin: '0 0 0.5rem 0'
                      }}>
                        💡 Sugestões:
                      </h4>
                      <ul style={{
                        color: '#0c5460',
                        fontSize: '0.85rem',
                        margin: '0',
                        paddingLeft: '1.2rem',
                        lineHeight: '1.4'
                      }}>
                        <li>Tente remover alguns filtros</li>
                        <li>Use termos de busca mais gerais</li>
                        <li>Verifique a ortografia</li>
                        <li>Explore outras categorias</li>
                      </ul>
                    </div>

                    {/* Botão de ação */}
                    <button 
                      onClick={() => {
                        console.log('🧹 Limpando filtros...');
                        setSelectedFilters({ category: null });
                        setSearchValue('');
                        setCurrentPage(1);
                        setForceUpdate(prev => prev + 1);
                      }}
                      style={{
                        padding: '12px 24px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 2px 4px rgba(0, 123, 255, 0.2)'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = '#0056b3';
                        e.target.style.transform = 'translateY(-1px)';
                        e.target.style.boxShadow = '0 4px 8px rgba(0, 123, 255, 0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = '#007bff';
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 2px 4px rgba(0, 123, 255, 0.2)';
                      }}
                    >
                      🧹 Limpar filtros e ver todas as notícias
                    </button>
                  </>
                ) : (
                  <>
                    {/* Ícone e título para caso sem notícias */}
                    <div style={{
                      fontSize: '3rem',
                      marginBottom: '1rem'
                    }}>
                      📰
                    </div>
                    
                    <h3 style={{
                      color: '#495057',
                      fontSize: '1.5rem',
                      fontWeight: '600',
                      margin: '0 0 1rem 0',
                      textAlign: 'center'
                    }}>
                      Nenhuma notícia disponível
                    </h3>
                    
                    <p style={{
                      color: '#6c757d',
                      fontSize: '1rem',
                      margin: '0 0 1.5rem 0',
                      textAlign: 'center',
                      lineHeight: '1.5'
                    }}>
                      Não conseguimos carregar as notícias no momento.
                    </p>

                    <button 
                      onClick={refreshNews}
                      style={{
                        padding: '12px 24px',
                        backgroundColor: '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        transition: 'all 0.2s ease',
                        boxShadow: '0 2px 4px rgba(40, 167, 69, 0.2)'
                      }}
                      onMouseOver={(e) => {
                        e.target.style.backgroundColor = '#218838';
                        e.target.style.transform = 'translateY(-1px)';
                        e.target.style.boxShadow = '0 4px 8px rgba(40, 167, 69, 0.3)';
                      }}
                      onMouseOut={(e) => {
                        e.target.style.backgroundColor = '#28a745';
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = '0 2px 4px rgba(40, 167, 69, 0.2)';
                      }}
                    >
                      🔄 Tentar carregar novamente
                    </button>
                  </>
                )}
              </div>
            )}
            
            {newsList.map((n, i) => (
              <NewsCard
                key={i}
                image={n.image}
                imageAlt={n.imageAlt}
                title={n.title}
                description={n.description}
                date={n.date}
                onClick={n.onClick || (() => {
                  console.log('🔗 Clicando na notícia:', n);
                  if (n.link && n.link !== '#') {
                    window.open(n.link, '_blank', 'noopener,noreferrer');
                  } else {
                    alert('Link da notícia não disponível');
                  }
                })}
              />
            ))}

            {/* Informação de resultados */}
            {newsList.length > 0 && (
              <div style={{
                textAlign: 'center',
                padding: '1rem',
                color: '#6c757d',
                fontSize: '14px',
                borderTop: '1px solid #f3f4f6'
              }}>
                Exibindo {(currentPage - 1) * itemsPerPage + 1} a {Math.min(currentPage * itemsPerPage, (allNewsCache.filter(news => {
                  // Aplica os mesmos filtros para calcular o total correto
                  let matches = true;
                  
                  if (searchValue && searchValue.trim()) {
                    const searchTerm = searchValue.toLowerCase();
                    matches = matches && (
                      news.title.toLowerCase().includes(searchTerm) ||
                      news.description.toLowerCase().includes(searchTerm)
                    );
                  }
                  
                  if (selectedFilters.category && selectedFilters.category !== null) {
                    matches = matches && news.category.toLowerCase().trim() === selectedFilters.category.toLowerCase().trim();
                  }
                  
                  return matches;
                }).length))} de {allNewsCache.filter(news => {
                  // Mesmo filtro para calcular o total
                  let matches = true;
                  
                  if (searchValue && searchValue.trim()) {
                    const searchTerm = searchValue.toLowerCase();
                    matches = matches && (
                      news.title.toLowerCase().includes(searchTerm) ||
                      news.description.toLowerCase().includes(searchTerm)
                    );
                  }
                  
                  if (selectedFilters.category && selectedFilters.category !== null) {
                    matches = matches && news.category.toLowerCase().trim() === selectedFilters.category.toLowerCase().trim();
                  }
                  
                  return matches;
                }).length} notícias
              </div>
            )}

            {/* Paginação Padronizada */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginTop: '2rem',
                padding: '1rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                  showFirstLast={true}
                  size="medium"
                  variant="default"
                />
              </div>
            )}
          </div>

          {/* Linha inferior: feed à esquerda e categorias à direita */}
          <div className={styles.bottomRow}>
            <div
              role="region"
              aria-label="Feed de outras notícias"
            >
              <NewsFeed 
                title="Outras Notícias"
                items={fixedFeedItems}
                maxItems={8}
                onItemClick={(item) => {
                  console.log('🔗 Clicando no item do feed:', item);
                  if (item.link && item.link !== '#') {
                    window.open(item.link, '_blank', 'noopener,noreferrer');
                  } else {
                    alert('Link da notícia não disponível');
                  }
                }}
                emptyMessage="Nenhuma notícia adicional no momento."
              />
              {/* Debug - mostra fixedFeedItems no console */}
              {console.log('🔍 DEBUG Feed Fixo:', fixedFeedItems)}
            </div>
            <div 
              className={styles.categoriesBox}
              role="navigation"
              aria-label="Categorias de notícias"
            >
              <h3 className={styles.categoriesTitle}>Categorias</h3>
              <div className={styles.categoriesList}>
                {categories.map((c, i) => (
                  <CategoryItem
                    key={i}
                    icon={c.icon}
                    label={c.label}
                    count={c.count}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default News;
