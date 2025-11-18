import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useKeyboardNavigation } from "../../hooks/useKeyboardNavigation";
import Sidebar from "../common/Sidebar";
import {
  LayoutDashboard,
  Users,
  Bell,
  Upload as UploadIcon,
  Search,
  ChevronDown,
  Menu,
  FileDown,
} from "lucide-react";
import FilterButton from "../common/FilterButton";
import Header from "../common/Header";
import SearchInput from "../common/SearchInput";
import DashboardCard from "../dashboard/DashboardCard";
import { generateDashboardPDF } from "../../utils/pdfGenerator";

const API_URL = import.meta.env.VITE_API_URL || "https://wjpecaw2gl.execute-api.us-east-2.amazonaws.com/dev/query-all-atendimentos";

const QualityTrendChart = ({ dataPoints = [] }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const chartData = dataPoints;

  if (!chartData || chartData.length === 0) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#64748b",
          fontSize: "14px",
        }}
      >
        Nenhum dado disponível
      </div>
    );
  }

  return (
    <div
      id="quality-trend-chart"
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        padding: "10px 10px 5px 10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="100%" height="180" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        {[20, 60, 100, 140].map((y, i) => (
          <line
            key={`grid-${i}`}
            x1="30"
            y1={y}
            x2="370"
            y2={y}
            stroke="#f1f5f9"
            strokeWidth="1"
            strokeDasharray="4,4"
          />
        ))}
        
        {/* Axes */}
        <line x1="30" y1="10" x2="30" y2="150" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="30" y1="150" x2="370" y2="150" stroke="#cbd5e1" strokeWidth="2" />
        
        {/* Y-axis labels */}
        <text x="22" y="15" fontSize="11" fill="#64748b" textAnchor="end" fontWeight="500">100</text>
        <text x="22" y="55" fontSize="11" fill="#64748b" textAnchor="end" fontWeight="500">75</text>
        <text x="22" y="95" fontSize="11" fill="#64748b" textAnchor="end" fontWeight="500">50</text>
        <text x="22" y="135" fontSize="11" fill="#64748b" textAnchor="end" fontWeight="500">25</text>
        <text x="22" y="155" fontSize="11" fill="#64748b" textAnchor="end" fontWeight="500">0</text>
        
        {/* X-axis labels */}
        {chartData.map((point, i) => (
          <text
            key={`label-${i}`}
            x={point.x}
            y="170"
            fontSize="11"
            fill="#64748b"
            textAnchor="middle"
            fontWeight="500"
          >
            {point.month}
          </text>
        ))}
        
        {/* Gradient area under line */}
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <polygon
          fill="url(#lineGradient)"
          points={`30,150 ${chartData.map(p => `${p.x},${p.y}`).join(' ')} 360,150`}
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.8s ease-in-out'
          }}
        />
        
        {/* Line */}
        <polyline
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={chartData.map(p => `${p.x},${p.y}`).join(' ')}
          style={{
            strokeDasharray: isVisible ? 'none' : '1000',
            strokeDashoffset: isVisible ? '0' : '1000',
            transition: 'stroke-dashoffset 1.5s ease-in-out'
          }}
        />
        
        {/* Points */}
        {chartData.map((point, i) => (
          <g key={`point-${i}`}>
            <circle
              cx={point.x}
              cy={point.y}
              r={hoveredPoint === i ? "5" : "3.5"}
              fill="white"
              stroke="#10b981"
              strokeWidth="2"
              style={{
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                filter: hoveredPoint === i ? 'drop-shadow(0 2px 4px rgba(16, 185, 129, 0.4))' : 'none'
              }}
              onMouseEnter={() => setHoveredPoint(i)}
              onMouseLeave={() => setHoveredPoint(null)}
            />
            {hoveredPoint === i && (
              <g>
                <rect
                  x={point.x - 22}
                  y={point.y - 35}
                  width="44"
                  height="26"
                  rx="4"
                  fill="#1f2937"
                  opacity="0.95"
                />
                <text
                  x={point.x}
                  y={point.y - 23}
                  fontSize="11"
                  fill="white"
                  textAnchor="middle"
                  fontWeight="600"
                >
                  {point.value}%
                </text>
                <text
                  x={point.x}
                  y={point.y - 13}
                  fontSize="9"
                  fill="#d1d5db"
                  textAnchor="middle"
                >
                  {point.month}
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
};

const MetricasPrincipais = ({ data = [] }) => {
  const [hoveredBar, setHoveredBar] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const icons = ["�", "⭐", "💭", "⏱"];
  const colors = ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b"];

  const metricas = data.map((item, i) => ({
    label: item.name,
    value: item.score,
    maxValue: item.maxValue || 100,
    color: colors[i % colors.length],
    icon: icons[i % icons.length]
  }));

  return (
    <div
      id="metricas-principais"
      style={{
        padding: "16px 20px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        height: "100%",
        justifyContent: "center",
      }}
    >
      {metricas.map((item, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            cursor: "pointer",
          }}
          onMouseEnter={() => setHoveredBar(index)}
          onMouseLeave={() => setHoveredBar(null)}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: hoveredBar === index ? "600" : "500",
                  color: "#1f2937",
                  transition: "font-weight 0.2s ease",
                }}
              >
                {item.label}
              </span>
            </div>
            <span
              style={{
                fontSize: "15px",
                fontWeight: "700",
                color: item.color,
                transition: "all 0.2s ease",
                transform: hoveredBar === index ? "scale(1.1)" : "scale(1)",
              }}
            >
              {Math.round(item.value)}
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: "8px",
              backgroundColor: "#f1f5f9",
              borderRadius: "4px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <div
              style={{
                width: `${isVisible ? (item.value / item.maxValue) * 100 : 0}%`,
                height: "100%",
                backgroundColor: item.color,
                borderRadius: "4px",
                transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
                transitionDelay: `${index * 0.1}s`,
                boxShadow: hoveredBar === index ? `0 0 8px ${item.color}80` : "none",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

const RankingAtendentes = ({ data = [] }) => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  if (!data || data.length === 0) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#64748b",
          fontSize: "14px",
        }}
      >
        Nenhum dado disponível
      </div>
    );
  }

  const medals = ["🥇", "🥈", "🥉", "🏅", "⭐"];
  const colors = ["#FFD700", "#C0C0C0", "#CD7F32", "#10b981", "#3b82f6"];

  return (
    <div
      id="ranking-atendentes"
      style={{
        padding: "12px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        height: "100%",
        justifyContent: "center",
      }}
    >
      {data.map((atendente, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "10px",
            backgroundColor: hoveredItem === index ? "#f9fafb" : "transparent",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "all 0.2s ease",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(-20px)",
            transitionDelay: `${index * 0.1}s`,
          }}
          onMouseEnter={() => setHoveredItem(index)}
          onMouseLeave={() => setHoveredItem(null)}
        >
          <span style={{ fontSize: "24px", minWidth: "32px", textAlign: "center" }}>
            {medals[index % medals.length]}
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "13px", fontWeight: "600", color: "#1f2937", marginBottom: "4px" }}>
              {atendente.nome}
            </div>
            <div style={{ display: "flex", gap: "8px", fontSize: "11px", color: "#64748b" }}>
              <span>📞 {atendente.total}</span>
              <span>⭐ {atendente.avgQualidade.toFixed(1)}</span>
              <span>💭 {atendente.avgSentimento.toFixed(1)}</span>
            </div>
          </div>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: `conic-gradient(${colors[index % colors.length]} ${atendente.avgQualidade}%, #f1f5f9 0)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              transition: "transform 0.2s ease",
              transform: hoveredItem === index ? "scale(1.05)" : "scale(1)",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: "700",
                color: colors[index % colors.length],
              }}
            >
              {Math.round(atendente.avgQualidade)}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const SentimentAnalysis = ({ data: sentimentData = [] }) => {
  const [hoveredSegment, setHoveredSegment] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 300);
  }, []);

  if (!sentimentData || sentimentData.length === 0) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#64748b",
          fontSize: "14px",
        }}
      >
        Nenhum dado disponível
      </div>
    );
  }

  const data = sentimentData;
  
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;

  return (
    <div
      id="sentiment-analysis"
      style={{
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        flexWrap: "wrap",
        height: "100%",
      }}
    >
      <svg width="180" height="180" viewBox="0 0 200 200" style={{ flexShrink: 0 }}>
        {/* Círculo central para criar efeito donut */}
        <circle cx="100" cy="100" r="55" fill="white" />
        
        {/* Renderizar todos os paths primeiro */}
        {data.map((item, index) => {
          const angle = (item.value / total) * 360;
          const startAngle = currentAngle;
          const endAngle = currentAngle + angle;
          currentAngle += angle;
          
          const startAngleRad = ((startAngle - 90) * Math.PI) / 180;
          const endAngleRad = ((endAngle - 90) * Math.PI) / 180;
          const largeArcFlag = angle > 180 ? 1 : 0;
          
          const x1 = 100 + 80 * Math.cos(startAngleRad);
          const y1 = 100 + 80 * Math.sin(startAngleRad);
          const x2 = 100 + 80 * Math.cos(endAngleRad);
          const y2 = 100 + 80 * Math.sin(endAngleRad);
          
          const isHovered = hoveredSegment === index;
          const scale = isHovered ? 1.06 : 1;
          const radius = isHovered ? 83 : 80;
          
          const pathData = [
            `M 100 100`,
            `L ${x1} ${y1}`,
            `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
            "Z",
          ].join(" ");
          
          return (
            <path
              key={index}
              d={pathData}
              fill={item.color}
              stroke="white"
              strokeWidth="3"
              style={{
                cursor: "pointer",
                transition: "all 0.3s ease",
                transformOrigin: "100px 100px",
                transform: `scale(${isVisible ? scale : 0})`,
                transitionDelay: `${index * 0.1}s`,
                filter: isHovered ? `drop-shadow(0 3px 6px ${item.color}80)` : "none",
              }}
              onMouseEnter={() => setHoveredSegment(index)}
              onMouseLeave={() => setHoveredSegment(null)}
            />
          );
        })}
        
        {/* Renderizar texto por cima de todos os paths */}
        {hoveredSegment !== null && (
          <g style={{ pointerEvents: "none" }}>
            <text
              x="100"
              y="92"
              fontSize="28"
              textAnchor="middle"
            >
              {data[hoveredSegment].emoji}
            </text>
            <text
              x="100"
              y="118"
              fontSize="22"
              fontWeight="700"
              fill="#000000"
              textAnchor="middle"
            >
              {data[hoveredSegment].value}%
            </text>
          </g>
        )}
        
        {/* Texto central quando nada está hover */}
        {hoveredSegment === null && (
          <g>
            <text
              x="100"
              y="95"
              fontSize="18"
              fill="#64748b"
              textAnchor="middle"
              fontWeight="600"
            >
              Total
            </text>
            <text
              x="100"
              y="115"
              fontSize="24"
              fill="#1f2937"
              textAnchor="middle"
              fontWeight="700"
            >
              100%
            </text>
          </g>
        )}
      </svg>
      
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          minWidth: "140px",
        }}
      >
        {data.map((item, index) => {
          const isHovered = hoveredSegment === index;
          return (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                padding: "6px 10px",
                borderRadius: "6px",
                backgroundColor: isHovered ? `${item.color}15` : "transparent",
                transform: isHovered ? "translateX(3px)" : "translateX(0)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={() => setHoveredSegment(index)}
              onMouseLeave={() => setHoveredSegment(null)}
            >
              <div style={{ fontSize: "20px" }}>{item.emoji}</div>
              <div
                style={{
                  width: "14px",
                  height: "14px",
                  backgroundColor: item.color,
                  borderRadius: "3px",
                  boxShadow: isHovered ? `0 2px 6px ${item.color}80` : "none",
                  transition: "box-shadow 0.2s ease",
                  flexShrink: 0,
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: isHovered ? "600" : "500",
                    color: isHovered ? item.color : "#1f2937",
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "700",
                    color: item.color,
                    lineHeight: 1,
                  }}
                >
                  {item.value}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  
  // Refs para navegação
  const searchInputRef = useRef(null);
  const filterButtonRef = useRef(null);

  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);
  const [sidebarOpen, setSidebarOpen] = useState(typeof window !== 'undefined' ? window.innerWidth > 768 : true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({});
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [atendimentos, setAtendimentos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    qualityTrend: [],
    metricas: [],
    rankingAtendentes: [],
    sentimentData: []
  });

  // Adicionar animação CSS para toast
  useEffect(() => {
    const styleId = 'toast-animation-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Buscar dados da API
  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        const atendimentosData = data.data || [];
        setAtendimentos(atendimentosData);
        processarDadosDashboard(atendimentosData);
      })
      .catch((error) => {
        console.error('Erro ao buscar dados:', error);
        setAtendimentos([]);
      })
      .finally(() => setLoading(false));
  }, []);

  // Processar dados para os gráficos
  const processarDadosDashboard = (dados) => {
    if (!dados || dados.length === 0) {
      return;
    }

    // 1. Tendência de Qualidade (últimos 6 meses)
    const qualityByMonth = {};
    
    dados.forEach(atendimento => {
      if (atendimento.time_inicio && atendimento.score_qualidade) {
        const date = new Date(atendimento.time_inicio);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!qualityByMonth[monthKey]) {
          qualityByMonth[monthKey] = { total: 0, count: 0 };
        }
        qualityByMonth[monthKey].total += Number(atendimento.score_qualidade);
        qualityByMonth[monthKey].count += 1;
      }
    });

    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const sortedKeys = Object.keys(qualityByMonth).sort();
    
    const last6Months = sortedKeys.slice(-6);
    
    const qualityTrend = last6Months.map((key, index) => {
        const [year, month] = key.split('-');
        const monthIndex = parseInt(month) - 1;
        const avg = qualityByMonth[key].total / qualityByMonth[key].count;
        
        // Normalizar: se avg > 10, está em escala 0-100, se não está em 0-10
        const normalizedAvg = avg > 10 ? avg / 10 : avg;
        
        return {
          x: 60 + index * 60,
          y: 150 - (normalizedAvg / 10) * 140, // Escala de 0-10 para 150-10
          month: meses[monthIndex],
          value: Math.round(normalizedAvg * 10) / 10
        };
      });

    // 2. Métricas Principais (Total, Média Score, Média Sentimento, Média Duração)
    const totalAtendimentos = dados.length;
    
    // Calcular média de qualidade apenas com valores válidos
    const qualidadeValida = dados.filter(a => a.score_qualidade != null && a.score_qualidade > 0);
    const avgQualidade = qualidadeValida.length > 0
      ? qualidadeValida.reduce((sum, a) => sum + Number(a.score_qualidade), 0) / qualidadeValida.length
      : 0;
    
    // Calcular média de sentimento apenas com valores válidos
    const sentimentoValido = dados.filter(a => a.score_sentimento != null && a.score_sentimento > 0);
    const avgSentimento = sentimentoValido.length > 0
      ? sentimentoValido.reduce((sum, a) => sum + Number(a.score_sentimento), 0) / sentimentoValido.length
      : 0;
    
    // Calcular duração média em minutos
    let totalMinutos = 0;
    let countDuracao = 0;
    dados.forEach(a => {
      if (a.duracao) {
        const parts = a.duracao.split(':');
        if (parts.length === 3) {
          const mins = parseInt(parts[0]) * 60 + parseInt(parts[1]) + parseInt(parts[2]) / 60;
          totalMinutos += mins;
          countDuracao++;
        }
      }
    });
    const avgDuracao = countDuracao > 0 ? totalMinutos / countDuracao : 0;

    const metricas = [
      { 
        name: 'Total Atendimentos', 
        score: totalAtendimentos, 
        maxValue: Math.max(100, totalAtendimentos),
        icon: '📊',
        label: 'Total Atendimentos',
        value: totalAtendimentos,
        color: '#10b981'
      },
      { 
        name: 'Score Qualidade Médio', 
        score: Math.round(avgQualidade * 10), 
        maxValue: 100,
        icon: '⭐',
        label: 'Score Qualidade Médio',
        value: Math.round(avgQualidade * 10),
        color: '#f59e0b'
      },
      { 
        name: 'Score Sentimento Médio', 
        score: Math.round(avgSentimento * 100), 
        maxValue: 100,
        icon: '😊',
        label: 'Score Sentimento Médio',
        value: Math.round(avgSentimento * 100),
        color: '#3b82f6'
      },
      { 
        name: 'Duração Média (min)', 
        score: Math.round(avgDuracao), 
        maxValue: Math.max(60, Math.round(avgDuracao)),
        icon: '⏱️',
        label: 'Duração Média (min)',
        value: Math.round(avgDuracao),
        color: '#8b5cf6'
      }
    ];

    // 3. Ranking de Atendentes (Top 3)
    const atendenteStats = {};
    dados.forEach(atendimento => {
      const atendenteNome = atendimento.atendente?.nome || 'Desconhecido';
      if (!atendenteStats[atendenteNome]) {
        atendenteStats[atendenteNome] = {
          total: 0,
          somaQualidade: 0,
          somaSentimento: 0,
          countQualidade: 0,
          countSentimento: 0
        };
      }
      atendenteStats[atendenteNome].total += 1;
      
      // Somar apenas valores válidos
      if (atendimento.score_qualidade != null && atendimento.score_qualidade > 0) {
        atendenteStats[atendenteNome].somaQualidade += Number(atendimento.score_qualidade);
        atendenteStats[atendenteNome].countQualidade += 1;
      }
      if (atendimento.score_sentimento != null && atendimento.score_sentimento > 0) {
        atendenteStats[atendenteNome].somaSentimento += Number(atendimento.score_sentimento);
        atendenteStats[atendenteNome].countSentimento += 1;
      }
    });

    const rankingAtendentes = Object.entries(atendenteStats)
      .map(([nome, stats]) => ({
        nome,
        total: stats.total,
        avgQualidade: stats.countQualidade > 0 ? (stats.somaQualidade / stats.countQualidade) * 10 : 0,
        avgSentimento: stats.countSentimento > 0 ? (stats.somaSentimento / stats.countSentimento) * 100 : 0
      }))
      .sort((a, b) => b.avgQualidade - a.avgQualidade)
      .slice(0, 3);

    // 4. Análise de Sentimento
    const sentimentCounts = { positivo: 0, neutro: 0, negativo: 0 };
    
    // Filtrar apenas atendimentos com score de sentimento válido
    const atendimentosComSentimento = dados.filter(a => 
      a.score_sentimento != null && a.score_sentimento > 0
    );
    
    atendimentosComSentimento.forEach(atendimento => {
      const score = Number(atendimento.score_sentimento);
      if (score >= 0.7) sentimentCounts.positivo++;
      else if (score >= 0.4) sentimentCounts.neutro++;
      else sentimentCounts.negativo++;
    });

    const totalComSentimento = atendimentosComSentimento.length || 1;
    const sentimentData = [
      { 
        label: "Positivo", 
        value: Math.round((sentimentCounts.positivo / totalComSentimento) * 100), 
        color: "#10b981", 
        emoji: "😊" 
      },
      { 
        label: "Neutro", 
        value: Math.round((sentimentCounts.neutro / totalComSentimento) * 100), 
        color: "#f59e0b", 
        emoji: "😐" 
      },
      { 
        label: "Negativo", 
        value: Math.round((sentimentCounts.negativo / totalComSentimento) * 100), 
        color: "#ef4444", 
        emoji: "😢" 
      },
    ];

    setDashboardData({
      qualityTrend,
      metricas,
      rankingAtendentes,
      sentimentData
    });
  };

  // Função para mostrar toast
  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: '' });
    }, 4000);
  };

  // Função para gerar PDF
  const handleGeneratePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      await generateDashboardPDF(
        user,
        {
          positive: dashboardData.sentimentData[0]?.value || 0,
          neutral: dashboardData.sentimentData[1]?.value || 0,
          negative: dashboardData.sentimentData[2]?.value || 0
        },
        dashboardData
      );
      showToast('Relatório PDF gerado com sucesso!', 'success');
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      showToast('Erro ao gerar relatório. Tente novamente.', 'error');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Configuração de navegação por teclado
  useKeyboardNavigation({
    onEscape: () => {
      if (sidebarOpen && isMobile) {
        setSidebarOpen(false);
      }
    },
    shortcuts: {
      's': () => searchInputRef.current?.focus(),
      'f': () => filterButtonRef.current?.click(),
      'm': () => !isMobile && setSidebarOpen(!sidebarOpen),
      'a': () => navigate('/atendimentos'),
      'n': () => navigate('/noticias'),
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
        showToast('Erro ao fazer logout. Tente novamente.', 'error');
      }
    } catch (error) {
      console.error('❌ Erro inesperado no logout:', error);
      showToast('Erro inesperado. Tente novamente.', 'error');
    }
  };

  const filters = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "open", label: "Aberto" },
        { value: "closed", label: "Fechado" },
        { value: "pending", label: "Pendente" },
      ],
    },
    {
      key: "priority",
      label: "Prioridade",
      options: [
        { value: "low", label: "Baixa" },
        { value: "medium", label: "Média" },
        { value: "high", label: "Alta" },
      ],
    },
  ];

  // Menu items com navegação
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      active: true,
      onClick: () => {},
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

  const handleSidebarCollapse = (collapsed) => {
    setSidebarCollapsed(collapsed);
  };

  const handleSearchChange = (value) => {
    setSearchValue(value);
  };

  const getMainContentStyle = () => {
    const sidebarWidth = sidebarCollapsed ? "70px" : "280px";
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    return {
      marginLeft: isMobile ? "0" : (sidebarOpen ? sidebarWidth : "0"),
      marginTop: "100px",
      padding: isMobile ? "1rem" : "2rem",
      minHeight: "calc(100vh - 100px)",
      backgroundColor: "#f9fafb",
      transition: "margin-left 0.3s ease",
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

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
      {/* Toast Notification */}
      {toast.show && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: 9999,
            backgroundColor: toast.type === 'success' ? '#10b981' : '#ef4444',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            animation: 'slideInRight 0.3s ease-out',
            minWidth: '300px',
            maxWidth: '500px',
          }}
        >
          <span style={{ fontSize: '20px' }}>
            {toast.type === 'success' ? '✓' : '✕'}
          </span>
          <span style={{ fontSize: '14px', fontWeight: '500', flex: 1 }}>
            {toast.message}
          </span>
          <button
            onClick={() => setToast({ show: false, message: '', type: '' })}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '18px',
              padding: '0',
              width: '20px',
              height: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.8,
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
          >
            ×
          </button>
        </div>
      )}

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
          activeItem="dashboard"
          menuItems={menuItems}
          onToggle={setSidebarOpen}
          onCollapse={handleSidebarCollapse}
        />
      </div>

      {/* Header com z-index menor que a sidebar */}
      <div style={{ position: "relative", zIndex: 999 }}>
        <Header
          title="Dashboard"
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
        aria-label="Conteúdo principal do dashboard"
      >
        {/* Top Bar com Pesquisa e Filtros */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
            gap: "1rem",
            flexWrap: "wrap",
          }}
          role="search"
          aria-label="Pesquisa e filtros do dashboard"
        >
          <SearchInput
            ref={searchInputRef}
            placeholder="Pesquisar..."
            value={searchValue}
            onChange={handleSearchChange}
          />
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <button
              onClick={handleGeneratePDF}
              disabled={isGeneratingPDF}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 20px",
                backgroundColor: isGeneratingPDF ? "#6b7280" : "#003366",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: "500",
                cursor: isGeneratingPDF ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              }}
              onMouseEnter={(e) => {
                if (!isGeneratingPDF) {
                  e.currentTarget.style.backgroundColor = "#002244";
                  e.currentTarget.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isGeneratingPDF) {
                  e.currentTarget.style.backgroundColor = "#003366";
                  e.currentTarget.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                }
              }}
            >
              <FileDown size={18} />
              {isGeneratingPDF ? "Gerando..." : "Gerar Relatório PDF"}
            </button>
            <FilterButton
              ref={filterButtonRef}
              label="Filtros"
              filters={filters}
              selectedFilters={selectedFilters}
              onFiltersChange={setSelectedFilters}
              showCount={true}
              multiSelect={true}
              clearable={true}
              size="medium"
              variant="default"
            />
          </div>
        </div>
        {/* Dashboard Grid - Layout 2x2 */}
        {loading ? (
          <div style={{ 
            display: "flex", 
            justifyContent: "center", 
            alignItems: "center", 
            minHeight: "400px",
            fontSize: "16px",
            color: "#64748b"
          }}>
            Carregando dados...
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: typeof window !== 'undefined' && window.innerWidth <= 768 ? "1fr" : "1fr 1fr",
              gap: "20px",
              maxWidth: "100%",
            }}
            role="region"
            aria-label="Visualizações e gráficos do dashboard"
          >
            <DashboardCard title="Tendência de Qualidade">
              <QualityTrendChart dataPoints={dashboardData.qualityTrend} />
            </DashboardCard>
            <DashboardCard title="Métricas Principais">
              <MetricasPrincipais data={dashboardData.metricas} />
            </DashboardCard>
            <DashboardCard title="Top 3 Atendentes">
              <RankingAtendentes data={dashboardData.rankingAtendentes} />
            </DashboardCard>
            <DashboardCard title="Análise de Sentimento">
              <SentimentAnalysis data={dashboardData.sentimentData} />
            </DashboardCard>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardPage;
