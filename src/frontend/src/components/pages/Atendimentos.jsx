import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import useKeyboardNavigation from "../../hooks/useKeyboardNavigation";
import Sidebar from "../common/Sidebar";
import DataTable from "../common/DataTable";
import SquareDashboard from "../dashboard/SquareDashboard";
import Pagination from "../common/Pagination";
import FilterButton from "../common/FilterButton";
import {
  LayoutDashboard,
  Users,
  Bell,
  Upload as UploadIcon,
  Phone,
  Star,
  MessageCircle,
  Calendar,
  Menu,
} from "lucide-react";

import Header from "../common/Header";
import SearchInput from "../common/SearchInput";

const AtendimentosPage = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  
  // Refs para navegação
  const searchInputRef = useRef(null);
  const filterButtonRef = useRef(null);

  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);
  const [sidebarOpen, setSidebarOpen] = useState(typeof window !== 'undefined' ? window.innerWidth > 768 : true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [filters, setFilters] = useState({});
  const [atendimentos, setAtendimentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL || "https://wjpecaw2gl.execute-api.us-east-2.amazonaws.com/dev/query-all-atendimentos";
  
  // Configuração de navegação por teclado
  useKeyboardNavigation({
    onEscape: () => {
      if (sidebarOpen && isMobile) {
        setSidebarOpen(false);
      }
    },
    onArrowLeft: () => {
      if (currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    },
    onArrowRight: () => {
      const totalPages = Math.ceil(atendimentos.length / itemsPerPage) || 1;
      if (currentPage < totalPages) {
        setCurrentPage(currentPage + 1);
      }
    },
    shortcuts: {
      's': () => searchInputRef.current?.focus(),
      'f': () => filterButtonRef.current?.click(),
      'm': () => !isMobile && setSidebarOpen(!sidebarOpen),
      'd': () => navigate('/dashboard'),
      'n': () => navigate('/noticias'),
      'u': () => navigate('/upload'),
    },
  });
  useEffect(() => {
      setLoading(true);
      fetch(API_URL)
        .then(res => res.json())
        .then(data => {
          setAtendimentos(data.data || []);
        })
        .catch(() => {
          setAtendimentos([]);
        })
        .finally(() => setLoading(false));
    }, []);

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

  const handleSidebarCollapse = (collapsed) => {
    setSidebarCollapsed(collapsed);
  };

  const handleSearchChange = (value) => {
    setSearchValue(value);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Menu items com navegação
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
      active: true,
      onClick: () => {},
    },
    {
      id: "noticias",
      label: "Notícias",
      icon: <Bell size={20} />,
      active: false,
      onClick: () => navigate("/noticias"),
    },
    {
      id: "upload",
      label: "Upload",
      icon: <UploadIcon size={20} />,
      active: false,
      onClick: () => navigate("/upload"),
    },
  ];

  // Adiciona prioridade dinamicamente: score_qualidade < 6 => Alta, senão Normal
  const atendimentosComPrioridade = atendimentos.map(a => {
    let prioridade = null;
    const score = Number(a.score_qualidade);
    if (!isNaN(score)) {
      prioridade = score < 6 ? "Alta" : "Normal";
    }
    return { ...a, prioridade };
  });

  // Gera opções de status dinamicamente a partir dos dados reais
  const statusOptions = Array.from(
    new Set(atendimentosComPrioridade.map(a => a.status).filter(Boolean))
  ).map(status => ({ value: status, label: status }));

  // Sempre mostra as duas opções, independente dos dados
  const prioridadeOptions = [
    { value: "Alta", label: "Alta" },
    { value: "Normal", label: "Normal" },
  ];

  const filterOptions = [
    {
      key: "status",
      label: "Status",
      options: statusOptions,
    },
    {
      key: "prioridade",
      label: "Prioridade",
      options: prioridadeOptions,
    },
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    console.log("Filtros aplicados:", newFilters);
    // Aqui você pode aplicar a filtragem de dados na tabela conforme seu back-end ou lógica local
  };

  const getMainContentStyle = () => {
    const sidebarWidth = sidebarCollapsed ? "70px" : "280px";
    return {
      marginLeft: isMobile ? "0" : (sidebarOpen ? sidebarWidth : "0"),
      marginTop: "100px",
      padding: isMobile ? "1rem" : "2rem",
      minHeight: "calc(100vh - 100px)",
      backgroundColor: "#f9fafb",
      transition: "margin-left 0.3s ease",
      width: isMobile ? "100%" : "auto",
      maxWidth: isMobile ? "100%" : "calc(100vw - " + (sidebarOpen ? sidebarWidth : "0") + " - 4rem)",
      overflowX: "hidden",
      boxSizing: "border-box",
    };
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
        setSidebarOpen(!nowMobile);
        wasMobile = nowMobile;
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Estatísticas dinâmicas
  // Aplica filtros locais
  const filteredAtendimentos = atendimentosComPrioridade.filter(a => {
    // Filtro de busca (searchValue)
    if (searchValue && searchValue.trim() !== "") {
      const search = searchValue.trim().toLowerCase();
      // Procura em protocolo, atendente.nome, categoria.descricao, status
      const fields = [
        a.protocolo,
        a.status,
        a.atendente && a.atendente.nome,
        a.categoria && a.categoria.descricao,
        a.duracao,
        a.cliente && String(a.cliente.id)
      ];
      if (!fields.some(f => f && f.toString().toLowerCase().includes(search))) return false;
    }
    // Filtro de status (case-insensitive, aceita qualquer valor)
    if (filters.status && filters.status.length > 0) {
      if (!filters.status.some(s => (a.status || '').toLowerCase().includes(s.toLowerCase()))) return false;
    }
    // Filtro de prioridade (se existir campo prioridade)
    if (filters.prioridade && filters.prioridade.length > 0) {
      if (!a.prioridade || !filters.prioridade.some(p => (a.prioridade || '').toLowerCase().includes(p.toLowerCase()))) return false;
    }
    return true;
  });
  const totalChamadas = filteredAtendimentos.length;
  const totalPages = Math.ceil(filteredAtendimentos.length / itemsPerPage) || 1;
  const paginatedAtendimentos = filteredAtendimentos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const qualidadeMedia = atendimentos.length
    ? (
        atendimentos
          .map(a => Number(a.score_qualidade))
          .filter(n => !isNaN(n))
          .reduce((acc, n) => acc + n, 0) / atendimentos.filter(a => a.score_qualidade !== null).length
      ).toFixed(1)
    : "-";
  const sentimentoPositivo = atendimentos.length
    ? (
        (atendimentos.filter(a => Number(a.score_sentimento) > 0).length / atendimentos.length) *
        100
      ).toFixed(0) + "%"
    : "-";
  const hoje = new Date().toISOString().slice(0, 10);
  const totalHoje = atendimentos.filter(a => a.time_inicio && a.time_inicio.startsWith(hoje)).length;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      {/* Botão flutuante de menu para mobile */}
      {isMobile && !sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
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
          isOpen={sidebarOpen}
          activeItem="atendimentos"
          menuItems={menuItems}
          onToggle={setSidebarOpen}
          onCollapse={handleSidebarCollapse}
        />
      </div>

      {/* Header com z-index menor que a sidebar */}
      <div style={{ position: "relative", zIndex: 999 }}>
        <Header
          title="Atendimentos"
          sidebarOpen={sidebarOpen}
          sidebarCollapsed={sidebarCollapsed}
          onLogout={handleLogout}
          user={user}
        />
      </div>

      {/* Main Content */}
      <main 
        style={getMainContentStyle()}
        role="main"
        aria-label="Conteúdo principal de atendimentos"
      >
        {/* Top Bar com Pesquisa e Filtros */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "stretch" : "center",
            marginBottom: "1.5rem",
            gap: "1rem",
          }}
          role="search"
          aria-label="Pesquisa e filtros de atendimentos"
        >
          <SearchInput
            ref={searchInputRef}
            placeholder="Pesquisar..."
            value={searchValue}
            onChange={handleSearchChange}
          />
          <FilterButton
            ref={filterButtonRef}
            label="Filtros"
            filters={filterOptions}
            selectedFilters={filters}
            onFiltersChange={handleFiltersChange}
            multiSelect={true}
            clearable={true}
          />
        </div>

        {/* Cards de Estatísticas */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile 
              ? (window.innerWidth <= 360 ? "1fr" : "repeat(2, 1fr)")
              : "repeat(auto-fit, minmax(200px, 1fr))",
            gap: isMobile ? "0.75rem" : "1rem",
            marginBottom: "1.5rem",
            width: "100%",
            minWidth: 0,
          }}
          role="region"
          aria-label="Estatísticas de atendimentos"
          aria-live="polite"
          aria-atomic="true"
        >
          <SquareDashboard
            titulo="Total de Chamadas"
            valor={totalChamadas}
            icone={<Phone size={24} />}
            aria-label={`Total de ${totalChamadas} chamadas`}
          />
          <SquareDashboard
            titulo="Qualidade Média"
            valor={qualidadeMedia}
            icone={<Star size={24} />}
            aria-label={`Qualidade média de ${qualidadeMedia}`}
          />
          <SquareDashboard
            titulo="Sentimento Positivo"
            valor={sentimentoPositivo}
            icone={<MessageCircle size={24} />}
            aria-label={`${sentimentoPositivo} de sentimento positivo`}
          />
          <SquareDashboard
            titulo="Hoje"
            valor={totalHoje}
            icone={<Calendar size={24} />}
            aria-label={`${totalHoje} atendimentos hoje`}
          />
        </div>

        {/* Tabela de Atendimentos */}
        <div
          style={{
            width: "100%",
            overflowX: isMobile ? "auto" : "visible",
            marginBottom: "1rem",
          }}
          role="region"
          aria-label="Lista de atendimentos"
        >
          <DataTable
            data={paginatedAtendimentos}
            columns={[
              { key: 'protocolo', label: 'Protocolo', type: 'text' },
              { key: 'status', label: 'Status', type: 'text' },
              { key: 'prioridade', label: 'Prioridade', type: 'text' },
              { key: 'time_inicio', label: 'Data Início', type: 'dateOnly' },
              { key: 'time_inicio', label: 'Horário', type: 'timeOnly' },
              { key: 'duracao', label: 'Duração', type: 'text' },
              { key: 'score_qualidade', label: 'Score Qualidade', type: 'text' },
              { key: 'conf_qualidade', label: 'Conf. Qualidade', type: 'text' },
              { key: 'score_sentimento', label: 'Score Sentimento', type: 'text' },
              { key: 'conf_sentimento', label: 'Conf. Sentimento', type: 'text' },
              { key: 'atendente_nome', label: 'Atendente', type: 'text',
                getValue: row => row.atendente && row.atendente.nome ? row.atendente.nome : '-' },
              { key: 'cliente_id', label: 'Cliente', type: 'text',
                getValue: row => row.cliente && row.cliente.id ? row.cliente.id : '-' },
              { key: 'categoria_descricao', label: 'Categoria', type: 'text',
                getValue: row => row.categoria && row.categoria.descricao ? row.categoria.descricao : '-' },
            ]}
            paginationInfo={`Mostrando ${paginatedAtendimentos.length} de ${atendimentos.length} atendimentos`}
          />
        </div>

        {/* Paginação */}
        <div
          style={{
            marginTop: "1rem",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            showFirstLast={true}
          />
        </div>
      </main>
    </div>
  );
};

export default AtendimentosPage;
