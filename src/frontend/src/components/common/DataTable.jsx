import React, { useEffect, useState } from "react";
import styles from "./DataTable.module.css";

const DataTable = ({
  data = [],
  columns = [],
  onRowClick,
  onCellClick,
  showPagination = true,
  paginationInfo = "Mostrando dados",
  className = "",
  maxWidth = "100%",
  emptyMessage = "Nenhum dado encontrado",
  centerInViewport = true, // desativar centralização
  autoDetectSidebar = true, // prop para detectar sidebar automaticamente
}) => {
  const [viewportInfo, setViewportInfo] = useState({
    width: window.innerWidth,
    sidebarWidth: 0,
  });

  // Detecta largura da sidebar automaticamente
  const detectSidebarWidth = () => {
    if (!autoDetectSidebar) return 0;

    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return 0;

    const sidebarRect = sidebar.getBoundingClientRect();
    const isVisible = !sidebar.classList.contains("sidebar-closed");
    const isCollapsed = sidebar.classList.contains("sidebar-collapsed");

    if (!isVisible) return 0;
    if (isCollapsed) return 70;
    return 280; // largura padrão expandida
  };

  // Atualiza informações do viewport
  useEffect(() => {
    const updateViewportInfo = () => {
      setViewportInfo({
        width: window.innerWidth,
        sidebarWidth: detectSidebarWidth(),
      });
    };

    // Atualiza no mount
    updateViewportInfo();

    // Observer para mudanças na sidebar
    const observeSidebar = () => {
      const sidebar = document.querySelector(".sidebar");
      if (sidebar) {
        const observer = new MutationObserver(() => {
          updateViewportInfo();
        });

        observer.observe(sidebar, {
          attributes: true,
          attributeFilter: ["class"],
        });

        return observer;
      }
      return null;
    };

    // Listener para resize
    const handleResize = () => {
      updateViewportInfo();
    };

    window.addEventListener("resize", handleResize);
    const sidebarObserver = observeSidebar();

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      if (sidebarObserver) {
        sidebarObserver.disconnect();
      }
    };
  }, [autoDetectSidebar]);

  // Calcula estilos de centralização
  const getCenteringStyles = () => {
    if (!centerInViewport) return {};

    const isMobile = viewportInfo.width <= 768;
    const availableWidth = isMobile
      ? viewportInfo.width
      : viewportInfo.width - viewportInfo.sidebarWidth;

    return {
      position: "relative",
      margin: "0 auto",
      width: "100%",
      maxWidth: maxWidth,
      // Adiciona margem apenas em desktop quando há sidebar
      marginLeft:
        !isMobile && viewportInfo.sidebarWidth > 0 ? "auto" : undefined,
      marginRight:
        !isMobile && viewportInfo.sidebarWidth > 0 ? "auto" : undefined,
    };
  };

  // Dados padrão para demonstração (atendimentos)
  const defaultData = [
    {
      horario: "14:32 - 26/01/2025",
      atendente: "Maria Silva",
      protocolo: "#CG-2025-001234",
      qualidade: 9.2,
      sentimento: "feliz",
    },
    {
      horario: "14:15 - 26/01/2025",
      atendente: "João Santos",
      protocolo: "#CG-2025-001233",
      qualidade: 7.1,
      sentimento: "neutro",
    },
    {
      horario: "13:58 - 26/01/2025",
      atendente: "Ana Costa",
      protocolo: "#CG-2025-001232",
      qualidade: 8.7,
      sentimento: "feliz",
    },
    {
      horario: "13:42 - 26/01/2025",
      atendente: "Carlos Lima",
      protocolo: "#CG-2025-001231",
      qualidade: 5.3,
      sentimento: "triste",
    },
    {
      horario: "13:25 - 26/01/2025",
      atendente: "Lucia Oliveira",
      protocolo: "#CG-2025-001230",
      qualidade: 9.5,
      sentimento: "feliz",
    },
  ];

  // Colunas padrão para demonstração (atendimentos)
  const defaultColumns = [
    { key: "horario", label: "Horário da Chamada", type: "text" },
    { key: "atendente", label: "Atendente", type: "text" },
    { key: "protocolo", label: "Protocolo", type: "protocol" },
    { key: "audio", label: "Áudio", type: "audio" },
    { key: "transcricao", label: "Transcrição", type: "link" },
    { key: "qualidade", label: "Qualidade", type: "score" },
    { key: "sentimento", label: "Sentimento", type: "sentiment" },
  ];

  // Usar dados e colunas das props ou padrões
  const tableData = data.length > 0 ? data : defaultData;
  const tableColumns = columns.length > 0 ? columns : defaultColumns;

  // Renderizadores de células por tipo
  const renderCell = (value, column, item, index) => {
    const cellProps = {
      onClick: () => onCellClick && onCellClick(value, column, item, index),
      style: { cursor: onCellClick ? "pointer" : "default" },
    };

    switch (column.type) {
      case "text":
        return (
          <div className={styles.tableText} {...cellProps}>
            {value || "-"}
          </div>
        );

      case "date":
        // Formata data de ISO para pt-BR (data + hora)
        const formatDate = (dateString) => {
          if (!dateString || dateString === "-") return "-";
          try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return dateString;
            return date.toLocaleString("pt-BR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });
          } catch {
            return dateString;
          }
        };
        return (
          <div className={styles.tableText} {...cellProps}>
            {formatDate(value)}
          </div>
        );

      case "dateOnly":
        // Formata apenas a data (sem hora)
        const formatDateOnly = (dateString) => {
          if (!dateString || dateString === "-") return "-";
          try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return dateString;
            return date.toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            });
          } catch {
            return dateString;
          }
        };
        return (
          <div className={styles.tableText} {...cellProps}>
            {formatDateOnly(value)}
          </div>
        );

      case "timeOnly":
        // Formata apenas a hora (sem data)
        const formatTimeOnly = (dateString) => {
          if (!dateString || dateString === "-") return "-";
          try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return dateString;
            return date.toLocaleTimeString("pt-BR", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            });
          } catch {
            return dateString;
          }
        };
        return (
          <div className={styles.tableText} {...cellProps}>
            {formatTimeOnly(value)}
          </div>
        );

      case "protocol":
        return (
          <div className={styles.tableProtocol} {...cellProps}>
            {value || "-"}
          </div>
        );

      case "score":
        const numScore = typeof value === "string" ? parseFloat(value) : value;
        const scoreColor = getScoreBadgeColor(numScore);
        return (
          <span className={styles.scoreBadge} style={scoreColor} {...cellProps}>
            {numScore ? numScore.toFixed(1) : "-"}
          </span>
        );

      case "sentiment":
        return (
          <div className={styles.sentimentIcon} {...cellProps}>
            {getSentimentIcon(value)}
          </div>
        );

      case "audio":
        return (
          <button
            className={styles.audioButton}
            onClick={() =>
              onCellClick && onCellClick(value, column, item, index)
            }
          >
            ▶
          </button>
        );

      case "link":
        return (
          <button
            className={styles.linkButton}
            onClick={() =>
              onCellClick && onCellClick(value, column, item, index)
            }
          >
            {value || "Ver detalhes"}
          </button>
        );

      case "badge":
        return (
          <span
            className={styles.badge}
            style={{ backgroundColor: column.badgeColor || "#e5e7eb" }}
            {...cellProps}
          >
            {value || "-"}
          </span>
        );

      case "currency":
        return (
          <div className={styles.tableText} {...cellProps}>
            {value ? `R$ ${parseFloat(value).toFixed(2)}` : "-"}
          </div>
        );

      case "number":
        return (
          <div className={styles.tableText} {...cellProps}>
            {value ? Number(value).toLocaleString("pt-BR") : "-"}
          </div>
        );

      case "status":
        const statusColor = getStatusColor(value);
        return (
          <span
            className={styles.statusBadge}
            style={{ backgroundColor: statusColor }}
            {...cellProps}
          >
            {value || "-"}
          </span>
        );

      default:
        return (
          <div className={styles.tableText} {...cellProps}>
            {value || "-"}
          </div>
        );
    }
  };

  // Funções auxiliares para renderização
  const getSentimentIcon = (sentimento) => {
    switch (sentimento) {
      case "feliz":
      case "positive":
      case "happy":
        return "😊";
      case "neutro":
      case "neutral":
        return "😐";
      case "triste":
      case "negative":
      case "sad":
        return "😞";
      default:
        return "";
    }
  };

  const getScoreBadgeColor = (score) => {
    if (score >= 8.0) {
      return { backgroundColor: "#d1fae5" }; // green-100
    } else if (score >= 6.0) {
      return { backgroundColor: "#fef9c3" }; // yellow-100
    } else {
      return { backgroundColor: "#fee2e2" }; // red-100
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "ativo":
      case "active":
      case "aprovado":
      case "approved":
        return "#d1fae5"; // green-100
      case "inativo":
      case "inactive":
      case "rejeitado":
      case "rejected":
        return "#fee2e2"; // red-100
      case "pendente":
      case "pending":
      case "aguardando":
        return "#fef9c3"; // yellow-100
      default:
        return "#e5e7eb"; // gray-200
    }
  };

  // Se não há dados, mostrar mensagem vazia
  if (tableData.length === 0) {
    return (
      <div
        className={`${styles.dataTableContainer} ${className}`}
        style={{ ...getCenteringStyles() }}
      >
        <div className={styles.tableEmpty}>
          <div className={styles.emptyMessage}>{emptyMessage}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.dataTableContainer} ${className}`}
      style={{ ...getCenteringStyles() }}
    >
      <div className={styles.tableWrapper}>
        <table 
          className={styles.dataTable}
          role="table"
          aria-label="Tabela de dados"
          aria-rowcount={tableData.length}
        >
          <thead>
            <tr className={styles.tableHeaderRow} role="row">
              {tableColumns.map((column, index) => (
                <th 
                  key={index} 
                  className={styles.tableHeader}
                  role="columnheader"
                  scope="col"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map((item, index) => (
              <tr
                key={index}
                className={styles.tableRow}
                onClick={() => onRowClick && onRowClick(item, index)}
                style={{ cursor: onRowClick ? "pointer" : "default" }}
                role="row"
                aria-rowindex={index + 1}
              >
                {tableColumns.map((column, colIndex) => {
                  // Use column.getValue if present, otherwise use item[column.key]
                  const value = typeof column.getValue === 'function' ? column.getValue(item) : item[column.key];
                  return (
                    <td key={colIndex} className={styles.tableCell}>
                      {renderCell(value, column, item, index)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showPagination && (
        <div className={styles.tablePagination}>
          <div className={styles.paginationInfo}>{paginationInfo}</div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
