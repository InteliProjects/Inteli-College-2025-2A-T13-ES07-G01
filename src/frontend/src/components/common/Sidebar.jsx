import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  Bell,
  Upload,
  ChevronLeft,
  ChevronRight,
  Menu,
  Keyboard,
  X,
} from "lucide-react";
import logoImg from "../../assets/logo.png";
import styles from "./Sidebar.module.css";

const Sidebar = ({
  isOpen = true,
  onToggle,
  onCollapse,
  menuItems = [],
  logoSrc,
  activeItem = "dashboard",
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);
  const [showShortcutsModal, setShowShortcutsModal] = useState(false);

  // Observa o tamanho da tela para definir comportamento mobile
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fecha o modal com ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && showShortcutsModal) {
        setShowShortcutsModal(false);
      }
    };

    if (showShortcutsModal) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [showShortcutsModal]);

  const defaultMenuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      active: activeItem === "dashboard",
    },
    {
      id: "atendimentos",
      label: "Atendimentos",
      icon: <Users size={20} />,
      active: activeItem === "atendimentos",
    },
    {
      id: "noticias",
      label: "Notícias",
      icon: <Bell size={20} />,
      active: activeItem === "noticias",
    },
    {
      id: "upload",
      label: "Upload",
      icon: <Upload size={20} />,
      active: activeItem === "upload",
    },
  ];

  const items = menuItems.length > 0 ? menuItems : defaultMenuItems;

  const handleToggleCollapse = () => {
    const newCollapsedState = !collapsed;
    setCollapsed(newCollapsedState);
    if (onCollapse) {
      onCollapse(newCollapsedState);
    }
  };

  // Atalhos de teclado por página
  const keyboardShortcuts = [
    {
      category: "Navegação Global",
      shortcuts: [
        { key: "Tab", description: "Navegar entre elementos" },
        { key: "Esc", description: "Fechar modais/limpar busca" },
        { key: "Enter", description: "Confirmar ação" },
      ]
    },
    {
      category: "Dashboard",
      shortcuts: [
        { key: "S", description: "Focar na busca" },
        { key: "F", description: "Abrir filtros" },
        { key: "M", description: "Ir para menu" },
        { key: "A", description: "Ir para atendimentos" },
        { key: "N", description: "Ir para notícias" },
        { key: "U", description: "Ir para upload" },
      ]
    },
    {
      category: "Atendimentos",
      shortcuts: [
        { key: "S", description: "Focar na busca" },
        { key: "F", description: "Abrir filtros" },
        { key: "D", description: "Ir para dashboard" },
        { key: "←/→", description: "Navegar páginas" },
      ]
    },
    {
      category: "Notícias",
      shortcuts: [
        { key: "S", description: "Focar na busca" },
        { key: "F", description: "Abrir filtros" },
        { key: "D", description: "Ir para dashboard" },
        { key: "A", description: "Ir para atendimentos" },
        { key: "←/→", description: "Navegar páginas" },
      ]
    },
    {
      category: "Upload",
      shortcuts: [
        { key: "S", description: "Focar na busca" },
        { key: "F", description: "Abrir filtros" },
        { key: "D", description: "Ir para dashboard" },
        { key: "A", description: "Ir para atendimentos" },
        { key: "N", description: "Ir para notícias" },
      ]
    }
  ];

  return (
    <>
      {/* Botão mobile removido a pedido: abertura/fechamento será controlado pela página e pelo toggle interno */}

      {/* Overlay mobile */}
      {isMobile && isOpen && (
        <div
          className={styles.sidebarOverlay}
          onClick={() => onToggle && onToggle(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${
          !isOpen
            ? styles.sidebarClosed
            : collapsed
              ? styles.sidebarCollapsed
              : styles.sidebarExpanded
        } ${isOpen ? styles.sidebarOpen : ""}`}
        role="navigation"
        aria-label="Menu de navegação principal"
        aria-expanded={isOpen}
        aria-hidden={!isOpen}
      >
        {/* Header com logo e botão de colapsar */}
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarLogo}>
            {logoSrc || logoImg ? (
              <img
                src={logoSrc || logoImg}
                alt="Logo"
                className={styles.sidebarLogoImg}
              />
            ) : (
              <div className={styles.sidebarLogoPlaceholder}>L</div>
            )}
          </div>

          <button
            className={styles.sidebarToggleBtn}
            onClick={() => {
              if (isMobile) {
                onToggle && onToggle(!isOpen);
                return;
              }
              handleToggleCollapse();
            }}
            aria-label={isMobile ? (isOpen ? 'Fechar menu' : 'Abrir menu') : (collapsed ? 'Expandir sidebar' : 'Colapsar sidebar')}
          >
            {isMobile ? (isOpen ? <ChevronLeft size={16} /> : <Menu size={16} />) : (collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />)}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className={styles.sidebarNav} role="menu">
          {items.map((item) => (
            <div key={item.id} className={styles.sidebarMenuItemWrapper}>
              <button
                className={`${styles.sidebarMenuItem} ${
                  collapsed ? styles.sidebarMenuItemCollapsed : ""
                } ${item.active ? styles.sidebarMenuItemActive : ""}`}
                onClick={() => {
                  if (item.onClick) item.onClick(item.id);
                  if (isMobile && onToggle) onToggle(false);
                }}
                role="menuitem"
                aria-current={item.active ? "page" : undefined}
                aria-label={item.label}
              >
                <span className={styles.sidebarMenuIcon}>{item.icon}</span>
                <span className={styles.sidebarMenuLabel}>{item.label}</span>
              </button>
              {collapsed && (
                <div className={styles.sidebarTooltip}>{item.label}</div>
              )}
            </div>
          ))}
        </nav>

        {/* Botão de Atalhos de Teclado */}
        <div className={styles.sidebarFooter}>
          <button
            className={`${styles.sidebarShortcutsBtn} ${collapsed ? styles.sidebarShortcutsBtnCollapsed : ''}`}
            onClick={() => setShowShortcutsModal(true)}
            aria-label="Ver atalhos de teclado"
            title="Atalhos de teclado"
          >
            <Keyboard size={20} />
            {!collapsed && <span>Atalhos</span>}
          </button>
        </div>
      </aside>

      {/* Modal de Atalhos */}
      {showShortcutsModal && (
        <div className={styles.shortcutsModalOverlay} onClick={() => setShowShortcutsModal(false)}>
          <div className={styles.shortcutsModal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.shortcutsModalHeader}>
              <div className={styles.shortcutsModalTitle}>
                <Keyboard size={24} />
                <h2>Atalhos de Teclado</h2>
              </div>
              <button
                className={styles.shortcutsModalClose}
                onClick={() => setShowShortcutsModal(false)}
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.shortcutsModalContent}>
              {keyboardShortcuts.map((section, index) => (
                <div key={index} className={styles.shortcutsSection}>
                  <h3 className={styles.shortcutsSectionTitle}>{section.category}</h3>
                  <div className={styles.shortcutsList}>
                    {section.shortcuts.map((shortcut, idx) => (
                      <div key={idx} className={styles.shortcutItem}>
                        <kbd className={styles.shortcutKey}>{shortcut.key}</kbd>
                        <span className={styles.shortcutDescription}>{shortcut.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.shortcutsModalFooter}>
              <p>💡 Dica: Pressione <kbd>Esc</kbd> para fechar este modal</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
