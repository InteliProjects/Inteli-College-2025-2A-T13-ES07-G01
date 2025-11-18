import React from 'react';
import styles from './UploadSummaryCard.module.css';

/**
 * UploadSummaryCard - Card de resumo do upload
 * 
 * @param {number} totalFiles - Total de arquivos
 * @param {number} processedFiles - Arquivos processados
 * @param {number} pendingFiles - Arquivos pendentes
 * @param {string} lastUpload - Data do último upload
 * @param {string} className - Classes CSS adicionais
 * 
 * @example
 * <UploadSummaryCard 
 *   totalFiles={10}
 *   processedFiles={8}
 *   pendingFiles={2}
 *   lastUpload="12/06/2025 14:11"
 * />
 */
const UploadSummaryCard = ({ 
  totalFiles = 0,
  processedFiles = 0,
  pendingFiles = 0,
  lastUpload = null,
  className = ""
}) => {
  const processedPercentage = totalFiles > 0 ? Math.round((processedFiles / totalFiles) * 100) : 0;

  return (
    <div className={`${styles.summaryCard} ${className}`}>
      <div className={styles.summaryHeader}>
        <h3 className={styles.summaryTitle}>Resumo de Uploads</h3>
        <div className={styles.summaryDate}>
          {lastUpload && `Último upload: ${lastUpload}`}
        </div>
      </div>
      
      <div className={styles.summaryStats}>
        <div className={styles.statItem}>
          <div className={styles.statValue}>{totalFiles}</div>
          <div className={styles.statLabel}>Total de Arquivos</div>
        </div>
        
        <div className={styles.statItem}>
          <div className={`${styles.statValue} ${styles.processed}`}>{processedFiles}</div>
          <div className={styles.statLabel}>Processados</div>
        </div>
        
        <div className={styles.statItem}>
          <div className={`${styles.statValue} ${styles.pending}`}>{pendingFiles}</div>
          <div className={styles.statLabel}>Pendentes</div>
        </div>
      </div>
      
      <div className={styles.progressSection}>
        <div className={styles.progressLabel}>
          Progresso de Processamento: {processedPercentage}%
        </div>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill}
            style={{ width: `${processedPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadSummaryCard;
