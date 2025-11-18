import React from "react";
import { LogOut } from "lucide-react";
import styles from "./Header.module.css";

const Header = ({
  title, // Removido valor padrão para ser modular
  showLogout = true,
  logoutText = "Sair",
  onLogout,
  className = "",
  sidebarOpen = true, // Prop para controlar se a sidebar está aberta
  sidebarCollapsed = false, // Nova prop para controlar se está colapsada
  user = null, // Nova prop para informações do usuário
  onToggleSidebar, // Callback opcional para abrir/fechar sidebar (não usado sem botão de menu)
}) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      console.log("Logout clicked");
    }
  };

  // Função para calcular o paddingLeft baseado no estado da sidebar e no viewport
  const getHeaderPaddingLeft = () => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    if (isMobile) return "1rem"; // Em mobile, header ocupa toda a largura
    if (!sidebarOpen) return "1.5rem"; // Sidebar fechada
    return sidebarCollapsed ? "7.5rem" : "21rem"; // Colapsada (70px) ou expandida (280px)
  };

  const headerStyle = {
    backgroundColor: "white",
    borderBottom: "1px solid #e5e7eb",
    padding: typeof window !== 'undefined' && window.innerWidth <= 768 ? "1rem" : "1.5rem",
    paddingLeft: getHeaderPaddingLeft(),
    paddingRight: typeof window !== 'undefined' && window.innerWidth <= 768 ? "1rem" : "3rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    boxSizing: "border-box",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 1000,
    transition: "padding-left 0.3s ease", // Transição suave
  };

  const titleStyle = {
    fontSize: "1.875rem",
    fontWeight: "bold",
    color: "#1e3a8a",
    margin: 0,
  };

  const logoutButtonStyle = {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.5rem 1rem",
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    fontSize: "1.125rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  };

  const userInfoStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  };

  const userTextStyle = {
    fontSize: "0.875rem",
    color: "#6b7280",
  };

  const userEmailStyle = {
    fontSize: "0.875rem",
    fontWeight: "600",
    color: "#374151",
  };

  return (
    <div style={headerStyle} className={`${styles.header} ${className}`}>
      <h1 className={styles.headerTitle}>{title}</h1>

      {showLogout && (
        <div style={userInfoStyle}>
          {/* Informação do usuário */}
          {user && (
            <div>
              <span style={userTextStyle}>Logado como: </span>
              <span style={userEmailStyle}>{user.email || user.username || 'Usuário'}</span>
            </div>
          )}
          
          {/* Botão de logout personalizado */}
          <button
            onClick={handleLogout}
            style={logoutButtonStyle}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#b91c1c";
              e.target.style.transform = "translateY(-1px)";
              e.target.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#dc2626";
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
            }}
          >
            <LogOut size={16} />
            {logoutText}
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
