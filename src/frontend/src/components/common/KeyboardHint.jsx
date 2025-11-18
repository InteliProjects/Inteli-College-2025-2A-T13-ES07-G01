import React, { useState } from 'react';
import { Keyboard, X, Info } from 'lucide-react';
import styles from './KeyboardHint.module.css';

/**
 * KeyboardHint - Componente que mostra ao usuário que há navegação por teclado disponível
 * 
 * @param {Array} shortcuts - Lista de atalhos disponíveis
 * @param {string} position - Posição do hint (bottom-right, bottom-left, top-right, top-left)
 * @param {boolean} autoHide - Se deve esconder automaticamente após alguns segundos
 */
const KeyboardHint = ({ 
  shortcuts = [], 
  position = 'bottom-right',
  autoHide = false,
  autoHideDelay = 10000 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  React.useEffect(() => {
    if (autoHide && !isExpanded) {
      const timer = setTimeout(() => {
        setIsDismissed(true);
      }, autoHideDelay);
      return () => clearTimeout(timer);
    }
  }, [autoHide, autoHideDelay, isExpanded]);

  if (isDismissed) return null;

  const defaultShortcuts = [
    { key: 'Tab', description: 'Navegar entre campos' },
    { key: 'Enter', description: 'Confirmar/Enviar' },
    { key: 'Esc', description: 'Cancelar/Fechar' },
  ];

  const displayShortcuts = shortcuts.length > 0 ? shortcuts : defaultShortcuts;

  return (
    <div className={`${styles.keyboardHint} ${styles[position]}`}>
      {!isExpanded ? (
        <button
          className={styles.hintButton}
          onClick={() => setIsExpanded(true)}
          aria-label="Ver atalhos de teclado disponíveis"
          title="Atalhos de teclado disponíveis"
        >
          <Keyboard size={20} />
          <span className={styles.hintText}>Atalhos de teclado</span>
        </button>
      ) : (
        <div className={styles.hintExpanded} role="dialog" aria-label="Atalhos de teclado">
          <div className={styles.hintHeader}>
            <div className={styles.hintTitle}>
              <Keyboard size={18} />
              <span>Atalhos de Teclado</span>
            </div>
            <button
              className={styles.closeButton}
              onClick={() => setIsExpanded(false)}
              aria-label="Fechar"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className={styles.hintContent}>
            <div className={styles.infoBox}>
              <Info size={16} />
              <span>Você pode navegar por todo o sistema usando apenas o teclado!</span>
            </div>
            
            <div className={styles.shortcutsList}>
              {displayShortcuts.map((shortcut, index) => (
                <div key={index} className={styles.shortcutItem}>
                  <kbd className={styles.key}>{shortcut.key}</kbd>
                  <span className={styles.description}>{shortcut.description}</span>
                </div>
              ))}
            </div>
            
            <div className={styles.hintFooter}>
              <small>Mais atalhos disponíveis após o login</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default KeyboardHint;
