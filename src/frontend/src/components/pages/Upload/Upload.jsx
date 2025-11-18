import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";
import axios from "axios";
import { Upload as UploadIcon, LayoutDashboard, Users, Bell, Clock } from "lucide-react";
import Sidebar from "../../common/Sidebar";
import Header from "../../common/Header";
import Pagination from "../../common/Pagination";
import DataTable from "../../common/DataTable";
import useKeyboardNavigation from "../../../hooks/useKeyboardNavigation";
import styles from "./Upload.module.css";

// Função para formatar a data para o input datetime-local
const toDateTimeLocal = (date) => {
    const pad = (num) => num.toString().padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

function Upload() {
    const navigate = useNavigate();
    const { logout, user } = useAuth();

    const [isOpen, setIsOpen] = useState(window.innerWidth > 768);
    const [collapsed, setCollapsed] = useState(false);

    const [fileList, setFileList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attendentes, setAttendentes] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [selectedAtendente, setSelectedAtendente] = useState("");
    const [selectedCliente, setSelectedCliente] = useState("");

    // Estados de paginação
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [startTime, setStartTime] = useState(toDateTimeLocal(new Date()));
    const [endTime, setEndTime] = useState(() => {
        const endDate = new Date();
        endDate.setHours(endDate.getHours() + 1); // Padrão de 1 hora de duração
        return toDateTimeLocal(endDate);
    });
    const [duration, setDuration] = useState("1h 0m 0s");

    const fileInputRef = useRef(null);
    const API_BASE_URL = "https://0mk9263ogh.execute-api.us-east-2.amazonaws.com/dev";

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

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
            const totalPages = Math.ceil(fileList.length / itemsPerPage) || 1;
            if (currentPage < totalPages) {
                setCurrentPage(currentPage + 1);
            }
        },
        shortcuts: {
            'd': () => navigate('/dashboard'),
            'a': () => navigate('/atendimentos'),
            'n': () => navigate('/noticias'),
            'm': () => !isMobile && setIsOpen(!isOpen),
        },
    });

    const menuItems = [
        { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={20} />, onClick: () => navigate("/dashboard") },
        { id: "atendimentos", label: "Atendimentos", icon: <Users size={20} />, onClick: () => navigate("/atendimentos") },
        { id: "noticias", label: "Notícias", icon: <Bell size={20} />, onClick: () => navigate("/noticias") },
        { id: "upload", label: "Upload", icon: <UploadIcon size={20} />, onClick: () => navigate("/upload"), active: true },
    ];

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch {
            alert("Erro inesperado ao fazer logout.");
        }
    };

    const fetchAllData = async () => {
        setLoading(true);
        setError("");
        try {
            const [filesRes, attendentesRes, clientesRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/list-audio`),
                axios.get(`${API_BASE_URL}/list-attendentes`),
                axios.get(`${API_BASE_URL}/list-clientes`),
            ]);
            
            setFileList((filesRes.data.files || []).map(f => ({ ...f, duracao: f.duracao || '-' })));
            setAttendentes(attendentesRes.data.atendentes || []);
            setClientes(clientesRes.data.clientes || []);
        } catch (err) {
            console.error("Falha ao buscar dados:", err);
            setError("Erro ao carregar dados da página.");
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchAllData();
    }, []);

    useEffect(() => {
        if (startTime && endTime) {
            const start = new Date(startTime);
            const end = new Date(endTime);

            if (end > start) {
                let diffSeconds = Math.floor((end - start) / 1000);
                const hours = Math.floor(diffSeconds / 3600);
                diffSeconds %= 3600;
                const minutes = Math.floor(diffSeconds / 60);
                const seconds = diffSeconds % 60;
                setDuration(`${hours}h ${minutes}m ${seconds}s`);
            } else {
                setDuration("Inválido");
            }
        }
    }, [startTime, endTime]);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobile(mobile);
            setIsOpen(window.innerWidth > 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleSelectClick = () => fileInputRef.current?.click();

    const onFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setError("");
        }
    };

    const handleUpload = async () => {
        if (!selectedFile || !selectedAtendente || !selectedCliente || !startTime || !endTime) {
            setError("Preencha todos os campos e selecione um arquivo.");
            return;
        }
        
        const start = new Date(startTime);
        const end = new Date(endTime);
        if (end <= start) {
            setError("A data/hora final deve ser posterior à data/hora inicial.");
            return;
        }

        try {
            const fileBase64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(selectedFile);
                reader.onload = () => resolve(reader.result.split(",")[1]);
                reader.onerror = (error) => reject(error);
            });
            
            const durationInSeconds = Math.floor((end - start) / 1000);

            const payload = { 
                file: fileBase64, 
                fileName: selectedFile.name, 
                id_cliente: selectedCliente, 
                id_atendente: selectedAtendente, 
                time_inicio: startTime,
                duracao: durationInSeconds
            };

            await axios.post(`${API_BASE_URL}/upload-audio`, payload);
            
            fetchAllData();

            setSelectedFile(null);
            setSelectedAtendente("");
            setSelectedCliente("");
            setStartTime(toDateTimeLocal(new Date()));
            const newEndTime = new Date();
            newEndTime.setHours(newEndTime.getHours() + 1);
            setEndTime(toDateTimeLocal(newEndTime));
            setError("");
            setCurrentPage(1); // Volta para a primeira página após upload
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
            
        } catch (err) {
            console.error(err);
            const errorMessage = err.response?.data?.message || "Erro ao enviar o áudio.";
            setError(errorMessage);
        }
    };

    // Funções de paginação
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    // Calcula itens da página atual
    const totalPages = Math.ceil(fileList.length / itemsPerPage) || 1;
    const paginatedFiles = fileList.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <div className={styles.page}>
            <div className={`${styles.sidebarWrapper} ${collapsed ? styles.collapsed : ''}`}>
                <Sidebar isOpen={isOpen} activeItem="upload" menuItems={menuItems} onToggle={() => setIsOpen(!isOpen)} onCollapse={() => setCollapsed(!collapsed)} collapsed={collapsed} />
            </div>
            <div className={`${styles.contentWrapper} ${collapsed ? styles.collapsed : ''}`}>
                <div className={styles.headerContainer}>
                    <Header title="Upload de Áudio" onLogout={handleLogout} user={user} />
                </div>
                <main className={styles.mainContent}>
                    <div className={styles.formContainerUpload}>
                        <h2 className={styles.fullWidth}>Enviar novo áudio</h2>
                        
                        {error && <div className={`${styles.simpleError} ${styles.fullWidth}`}><p>{error}</p><button onClick={() => setError("")}>✕</button></div>}
                        
                        <div className={styles.formField}>
                            <label>Atendente</label>
                            <select value={selectedAtendente} onChange={(e) => setSelectedAtendente(e.target.value)}>
                                <option value="">Selecione um atendente</option>
                                {attendentes.map((a) => <option key={a.id_atendente} value={a.id_atendente}>{a.nome}</option>)}
                            </select>
                        </div>

                        <div className={styles.formField}>
                            <label>Cliente</label>
                            <select value={selectedCliente} onChange={(e) => setSelectedCliente(e.target.value)}>
                                <option value="">Selecione um cliente</option>
                                {clientes.map((c) => <option key={c.id_cliente} value={c.id_cliente}>{c.nome}</option>)}
                            </select>
                        </div>

                        <div className={styles.formField}>
                            <label>Início do Atendimento</label>
                            <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                        </div>

                        <div className={styles.formField}>
                            <label>Fim do Atendimento</label>
                            <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
                        </div>
                        
                        <div className={styles.formField}>
                            <label>Duração</label>
                            <div className={styles.durationDisplay}>
                                <Clock size={16} />
                                <span>{duration}</span>
                            </div>
                        </div>

                        <div className={styles.formField}>
                            <label>Arquivo de Áudio</label>
                            <div className={styles.fileRowUpload}>
                                <button className={styles.uploadButtonUpload} onClick={handleSelectClick} type="button">
                                    <UploadIcon size={16} /><span>Selecionar</span>
                                </button>
                                <span className={styles.fileName}>{selectedFile ? selectedFile.name : "Nenhum arquivo"}</span>
                            </div>
                            <input ref={fileInputRef} type="file" accept="audio/*" style={{ display: "none" }} onChange={onFileChange} />
                        </div>

                        <div className={styles.formField}>
                             <label>&nbsp;</label>
                            <button className={styles.confirmButtonUpload} onClick={handleUpload} type="button">
                                Enviar Áudio
                            </button>
                        </div>
                    </div>

                    {/* Tabela de Arquivos */}
                    <div
                        style={{
                            width: "100%",
                            overflowX: isMobile ? "auto" : "visible",
                            marginBottom: "1rem",
                        }}
                        role="region"
                        aria-label="Lista de arquivos de áudio"
                    >
                        <DataTable
                            data={paginatedFiles}
                            columns={[
                                { key: 'uploadDate', label: 'Data Upload', type: 'text' },
                                { key: 'name', label: 'Arquivo', type: 'text' },
                                { key: 'duracao', label: 'Duração', type: 'text' },
                                { key: 'transcription', label: 'Transcrição', type: 'text' },
                                { key: 'analyzed', label: 'Analisado', type: 'text' },
                                { key: 'atendente', label: 'Atendente', type: 'text',
                                    getValue: row => row.atendente || '-' },
                            ]}
                            paginationInfo={`Mostrando ${paginatedFiles.length} de ${fileList.length} arquivos`}
                            emptyMessage={loading ? "Carregando..." : "Nenhum arquivo enviado ainda."}
                        />
                    </div>

                    {/* Paginação */}
                    {!loading && fileList.length > 0 && (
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
                    )}
                </main>
            </div>
        </div>
    );
}

export default Upload;