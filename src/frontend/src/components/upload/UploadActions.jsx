import React from 'react';
import styles from './UploadActions.module.css';

/**
 * UploadActions - Botões de ação para upload
 * 
 * @param {boolean} uploading - Estado de upload em progresso
 * @param {boolean} hasFile - Se há arquivo selecionado
 * @param {function} onUpload - Callback para upload
 * @param {function} onClear - Callback para limpar
 * @param {function} onCancel - Callback para cancelar
 * @param {string} className - Classes CSS adicionais
 * 
 * @example
 * <UploadActions 
 *   uploading={uploading}
 *   hasFile={!!uploadedFile}
 *   onUpload={handleUpload}
 *   onClear={() => setUploadedFile(null)}
 *   onCancel={() => setUploading(false)}
 * />
 */
const UploadActions = ({ 
  uploading = false,
  hasFile = false,
  onUpload,
  onClear,
  onCancel,
  className = ""
}) => {
  return (
    <div className={`${styles.actions} ${className}`}>
      {uploading ? (
        <button 
          className={styles.cancelBtn}
          onClick={onCancel}
          disabled={!onCancel}
        >
          Cancelar Upload
        </button>
      ) : (
        <>
          {hasFile && (
            <button 
              className={styles.uploadBtn}
              onClick={onUpload}
              disabled={!onUpload}
            >
              Enviar Arquivo
            </button>
          )}
          <button 
            className={styles.clearBtn}
            onClick={onClear}
            disabled={!onClear}
          >
            Limpar
          </button>
        </>
      )}
    </div>
  );
};

export default UploadActions;
