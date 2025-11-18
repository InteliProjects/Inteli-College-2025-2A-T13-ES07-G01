import React, { useRef } from 'react';
import styles from './FileDropArea.module.css';
import uploadCentralImg from '../../assets/uploadcentral.png';

/**
 * FileDropArea - Área de drag and drop para upload de arquivos
 * 
 * @param {boolean} dragActive - Estado de drag ativo
 * @param {boolean} uploading - Estado de upload em progresso
 * @param {object} uploadedFile - Arquivo já enviado
 * @param {function} onDrag - Callback para eventos de drag
 * @param {function} onDrop - Callback para drop de arquivo
 * @param {function} onFileSelect - Callback para seleção de arquivo
 * @param {function} onUploadAnother - Callback para enviar outro arquivo
 * @param {string} className - Classes CSS adicionais
 * 
 * @example
 * <FileDropArea 
 *   dragActive={dragActive}
 *   uploading={uploading}
 *   uploadedFile={uploadedFile}
 *   onDrag={handleDrag}
 *   onDrop={handleDrop}
 *   onFileSelect={handleFileSelect}
 *   onUploadAnother={() => setUploadedFile(null)}
 * />
 */
const FileDropArea = ({ 
  dragActive = false,
  uploading = false,
  uploadedFile = null,
  onDrag,
  onDrop,
  onFileSelect,
  onUploadAnother,
  className = ""
}) => {
  const fileInputRef = useRef(null);

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openFileDialog();
    }
  };

  return (
    <div className={styles.dropzoneSection}>
      <div 
        className={`${styles.dropzone} ${
          dragActive ? styles.dragActive : ''
        } ${
          uploading ? styles.uploading : ''
        } ${className}`}
        onDragEnter={onDrag}
        onDragLeave={onDrag}
        onDragOver={onDrag}
        onDrop={onDrop}
        onClick={openFileDialog}
        role="button"
        tabIndex={0}
        aria-label="Clique ou arraste um arquivo de áudio para fazer upload"
        aria-live="polite"
        onKeyDown={handleKeyDown}
      >
        {uploading ? (
          <>
            <div className={styles.spinner}></div>
            <div className={styles.dropzoneText}>Enviando arquivo...</div>
            <div className={styles.dropzoneSubtext}>Aguarde o processamento</div>
          </>
        ) : uploadedFile ? (
          <>
            <div className={styles.successIcon}>✓</div>
            <div className={styles.dropzoneText}>Arquivo enviado!</div>
            <div className={styles.dropzoneSubtext}>
              {uploadedFile.name} ({uploadedFile.size})
            </div>
            <button 
              className={styles.uploadAnother} 
              onClick={(e) => {
                e.stopPropagation();
                onUploadAnother?.();
              }}
            >
              Enviar outro arquivo
            </button>
          </>
        ) : (
          <>
            <img src={uploadCentralImg} alt="" className={styles.uploadCentral} />
            <div className={styles.dropzoneText}>
              {dragActive ? 'Solte o arquivo aqui' : 'Clique ou arraste um arquivo de áudio'}
            </div>
          </>
        )}
        
        <input 
          ref={fileInputRef}
          type="file" 
          accept="audio/*,.mp3,.wav,.ogg,.m4a" 
          className={styles.fileInput}
          onChange={onFileSelect}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};

export default FileDropArea;
