import React from 'react';
import styles from './ErrorMessage.module.css';

/**
 * ErrorMessage - Componente para exibir mensagens de erro
 * 
 * @param {string} message - Mensagem de erro
 * @param {string} type - Tipo de erro (error, warning, info)
 * @param {function} onDismiss - Callback para fechar a mensagem
 * @param {string} className - Classes CSS adicionais
 * 
 * @example
 * <ErrorMessage 
 *   message="Tipo de arquivo não suportado"
 *   type="error"
 *   onDismiss={() => setError('')}
 * />
 */
const ErrorMessage = ({ 
  message = "",
  type = "error",
  onDismiss,
  className = ""
}) => {
  if (!message) return null;

  const getIcon = () => {
    switch (type) {
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      case 'error':
      default:
        return '⚠';
    }
  };

  return (
    <div 
      className={`${styles.errorMessage} ${styles[type]} ${className}`}
      role="alert"
      aria-live="assertive"
    >
      <span className={styles.errorIcon}>{getIcon()}</span>
      <span className={styles.errorText}>{message}</span>
      {onDismiss && (
        <button 
          className={styles.dismissBtn}
          onClick={onDismiss}
          aria-label="Fechar mensagem"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
