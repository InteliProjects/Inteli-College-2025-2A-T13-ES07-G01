import React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import styles from "./Pagination.module.css";

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  showFirstLast = false,
  showPrevNext = true,
  maxVisiblePages = 5,
  size = "medium", // "small", "medium", "large"
  variant = "default", // "default", "outline", "minimal"
  disabled = false,
  className = "",
  prevText = "Anterior",
  nextText = "Próximo",
  firstText = "Primeira",
  lastText = "Última",
  showEllipsis = true,
  centerActive = true,
}) => {
  // Validações
  const validCurrentPage = Math.max(1, Math.min(currentPage, totalPages));
  const validTotalPages = Math.max(1, totalPages);
  
  // Adapta maxVisiblePages baseado no tamanho da tela
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 768);
  
  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const responsiveMaxPages = isMobile ? Math.min(3, maxVisiblePages) : maxVisiblePages;

  // Handlers
  const handlePageClick = (page) => {
    if (disabled || page === validCurrentPage) return;
    if (page < 1 || page > validTotalPages) return;
    onPageChange && onPageChange(page);
  };

  const handlePrevious = () => {
    handlePageClick(validCurrentPage - 1);
  };

  const handleNext = () => {
    handlePageClick(validCurrentPage + 1);
  };

  const handleFirst = () => {
    handlePageClick(1);
  };

  const handleLast = () => {
    handlePageClick(validTotalPages);
  };

  // Lógica para calcular páginas visíveis
  const getVisiblePages = () => {
    const pages = [];
    const half = Math.floor(responsiveMaxPages / 2);

    let start = Math.max(1, validCurrentPage - half);
    let end = Math.min(validTotalPages, start + responsiveMaxPages - 1);

    // Ajusta o início se não temos páginas suficientes no final
    if (end - start + 1 < responsiveMaxPages) {
      start = Math.max(1, end - responsiveMaxPages + 1);
    }

    // Adiciona primeira página e ellipsis se necessário
    if (showEllipsis && start > 1) {
      pages.push(1);
      if (start > 2) {
        pages.push("ellipsis-start");
      }
    }

    // Adiciona páginas visíveis
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    // Adiciona ellipsis e última página se necessário
    if (showEllipsis && end < validTotalPages) {
      if (end < validTotalPages - 1) {
        pages.push("ellipsis-end");
      }
      pages.push(validTotalPages);
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  // Classes CSS baseadas nas props
  const getButtonClass = (isActive = false, isDisabled = false) => {
    const baseClass = `${styles.paginationBtn} ${styles[`paginationBtn${size.charAt(0).toUpperCase() + size.slice(1)}`]} ${styles[`paginationBtn${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`;
    const activeClass = isActive ? styles.paginationBtnActive : "";
    const disabledClass = isDisabled ? styles.paginationBtnDisabled : "";
    return `${baseClass} ${activeClass} ${disabledClass}`.trim();
  };

  const containerClass =
    `${styles.paginationContainer} pagination-${size} ${className}`.trim();

  // Se só tem uma página, não mostra paginação
  if (validTotalPages <= 1) {
    return null;
  }

  return (
    <nav 
      className={containerClass}
      role="navigation"
      aria-label="Paginação"
    >
      {/* Botão Primeira */}
      {showFirstLast && (
        <button
          className={getButtonClass(false, disabled || validCurrentPage === 1)}
          onClick={handleFirst}
          disabled={disabled || validCurrentPage === 1}
          aria-label="Primeira página"
        >
          {firstText}
        </button>
      )}

      {/* Botão Anterior */}
      {showPrevNext && (
        <button
          className={getButtonClass(false, disabled || validCurrentPage === 1)}
          onClick={handlePrevious}
          disabled={disabled || validCurrentPage === 1}
          aria-label="Página anterior"
        >
          {variant === "minimal" ? (
            <ChevronLeft
              size={size === "small" ? 16 : size === "large" ? 20 : 18}
            />
          ) : (
            <>
              <ChevronLeft size={size === "small" ? 14 : 16} />
              <span className={styles.paginationBtnText}>{prevText}</span>
            </>
          )}
        </button>
      )}

      {/* Números das páginas */}
      <div className={styles.paginationNumbers}>
        {visiblePages.map((page, index) => {
          if (typeof page === "string") {
            // Renderiza ellipsis
            return (
              <div key={page} className={styles.paginationEllipsis}>
                <MoreHorizontal size={size === "small" ? 16 : 18} />
              </div>
            );
          }

          return (
            <button
              key={page}
              className={getButtonClass(page === validCurrentPage, disabled)}
              onClick={() => handlePageClick(page)}
              disabled={disabled}
              aria-label={`Página ${page}`}
              aria-current={page === validCurrentPage ? "page" : undefined}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Botão Próximo */}
      {showPrevNext && (
        <button
          className={getButtonClass(
            false,
            disabled || validCurrentPage === validTotalPages
          )}
          onClick={handleNext}
          disabled={disabled || validCurrentPage === validTotalPages}
          aria-label="Próxima página"
        >
          {variant === "minimal" ? (
            <ChevronRight
              size={size === "small" ? 16 : size === "large" ? 20 : 18}
            />
          ) : (
            <>
              <span className={styles.paginationBtnText}>{nextText}</span>
              <ChevronRight size={size === "small" ? 14 : 16} />
            </>
          )}
        </button>
      )}

      {/* Botão Última */}
      {showFirstLast && (
        <button
          className={getButtonClass(
            false,
            disabled || validCurrentPage === validTotalPages
          )}
          onClick={handleLast}
          disabled={disabled || validCurrentPage === validTotalPages}
          aria-label="Última página"
        >
          {lastText}
        </button>
      )}
    </nav>
  );
};

export default Pagination;
