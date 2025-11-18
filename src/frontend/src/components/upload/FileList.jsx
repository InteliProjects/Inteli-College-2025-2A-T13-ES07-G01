import React from 'react';
import DataTable from '../common/DataTable';
import Pagination from '../common/Pagination';
import styles from './FileList.module.css';

/**
 * FileList - Lista de arquivos enviados usando DataTable
 * 
 * @param {array} files - Lista de arquivos
 * @param {function} onRowClick - Callback para clique na linha
 * @param {function} onCellClick - Callback para clique na célula
 * @param {object} pagination - Configurações de paginação
 * @param {function} onPageChange - Callback para mudança de página
 * @param {string} className - Classes CSS adicionais
 * 
 * @example
 * <FileList 
 *   files={uploadedFiles}
 *   onRowClick={(file) => console.log('File clicked:', file)}
 *   onCellClick={(value, column, file) => console.log('Cell clicked:', value)}
 *   pagination={{ currentPage: 1, totalPages: 5 }}
 *   onPageChange={(page) => setCurrentPage(page)}
 * />
 */
const FileList = ({ 
  files = [],
  onRowClick,
  onCellClick,
  pagination = { currentPage: 1, totalPages: 1 },
  onPageChange,
  className = ""
}) => {
  // Dados padrão para demonstração
  const defaultFiles = [
    {
      data: '14:11 - 12/06/2025',
      membro: 'Arthur Ursus',
      arquivo: 'AU-2025-1214.mp3',
      transcricao: 'Ver transcrição',
      analisado: 'Sim',
      modificacao: '15:41 - 13/06/2025',
    },
    {
      data: '21:56 - 11/05/2025',
      membro: 'João Guilherme',
      arquivo: 'JG-2025-1121.mp3',
      transcricao: 'Ver transcrição',
      analisado: 'Sim',
      modificacao: '08:21 - 12/06/2025',
    },
    {
      data: '17:42 - 08/05/2025',
      membro: 'Isadora Santos',
      arquivo: 'IS-2025-0817.mp3',
      transcricao: 'Ver transcrição',
      analisado: 'Sim',
      modificacao: '18:12 - 09/05/2025',
    },
    {
      data: '13:35 - 05/04/2025',
      membro: 'Rafael Castro',
      arquivo: 'RC-2025-0513.mp3',
      transcricao: 'Ver transcrição',
      analisado: 'Não',
      modificacao: '13:35 - 05/04/2025',
    },
    {
      data: '09:25 - 02/04/2025',
      membro: 'Lucas Campos',
      arquivo: 'LC-2025-0209.mp3',
      transcricao: 'Ver transcrição',
      analisado: 'Não',
      modificacao: '09:25 - 02/05/2025',
    },
  ];

  const tableData = files.length > 0 ? files : defaultFiles;

  const columns = [
    { key: "data", label: "Data do Upload", type: "text" },
    { key: "membro", label: "Membro", type: "text" },
    { key: "arquivo", label: "Nome do Arquivo", type: "link" },
    { key: "transcricao", label: "Transcrição", type: "link" },
    { key: "analisado", label: "Áudio Analisado", type: "status" },
    { key: "modificacao", label: "Última modificação", type: "text" },
  ];

  return (
    <section className={`${styles.fileList} ${className}`}>
      <div className={styles.tableWrapper}>
        <DataTable
          data={tableData}
          columns={columns}
          onRowClick={onRowClick}
          onCellClick={onCellClick}
          showPagination={false}
          className={styles.dataTable}
        />
        
        {pagination.totalPages > 1 && (
          <div className={styles.paginationWrapper}>
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={onPageChange}
              size="medium"
              variant="default"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default FileList;
