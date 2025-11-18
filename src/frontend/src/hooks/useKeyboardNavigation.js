import { useEffect } from 'react';

/**
 * Hook customizado para adicionar navegação por teclado
 * @param {Object} config - Configuração de teclas e ações
 * @param {Function} config.onEscape - Callback para tecla ESC
 * @param {Function} config.onEnter - Callback para tecla Enter
 * @param {Function} config.onTab - Callback para tecla Tab
 * @param {Function} config.onArrowUp - Callback para seta para cima
 * @param {Function} config.onArrowDown - Callback para seta para baixo
 * @param {Function} config.onArrowLeft - Callback para seta para esquerda
 * @param {Function} config.onArrowRight - Callback para seta para direita
 * @param {Object} config.shortcuts - Atalhos customizados (ex: { 's': searchFunction, 'f': filterFunction })
 * @param {boolean} config.enabled - Se a navegação está habilitada (padrão: true)
 */
const useKeyboardNavigation = (config = {}) => {
  const {
    onEscape,
    onEnter,
    onTab,
    onArrowUp,
    onArrowDown,
    onArrowLeft,
    onArrowRight,
    shortcuts = {},
    enabled = true,
  } = config;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event) => {
      // Ignora se o usuário está digitando em um input ou textarea
      const isInputField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName);
      
      // Teclas especiais sempre funcionam
      switch (event.key) {
        case 'Escape':
          if (onEscape) {
            event.preventDefault();
            onEscape(event);
          }
          break;

        case 'Enter':
          if (onEnter && !isInputField) {
            event.preventDefault();
            onEnter(event);
          }
          break;

        case 'Tab':
          if (onTab) {
            // Não previne o comportamento padrão do Tab
            onTab(event);
          }
          break;

        case 'ArrowUp':
          if (onArrowUp && !isInputField) {
            event.preventDefault();
            onArrowUp(event);
          }
          break;

        case 'ArrowDown':
          if (onArrowDown && !isInputField) {
            event.preventDefault();
            onArrowDown(event);
          }
          break;

        case 'ArrowLeft':
          if (onArrowLeft && !isInputField) {
            event.preventDefault();
            onArrowLeft(event);
          }
          break;

        case 'ArrowRight':
          if (onArrowRight && !isInputField) {
            event.preventDefault();
            onArrowRight(event);
          }
          break;

        default:
          // Atalhos customizados (apenas quando não está em campo de input)
          if (!isInputField && shortcuts[event.key.toLowerCase()]) {
            // Verifica se precisa de modificadores (Ctrl, Alt, Shift)
            const shortcut = shortcuts[event.key.toLowerCase()];
            
            if (typeof shortcut === 'function') {
              event.preventDefault();
              const result = shortcut(event);
              
              // Aguarda um pequeno delay para o elemento focar, então dispara evento de foco
              // Isso permite que o TTS leia o elemento focado
              setTimeout(() => {
                if (document.activeElement) {
                  // Dispara evento de foco para que o TTS capture
                  const focusEvent = new FocusEvent('focus', { bubbles: true });
                  document.activeElement.dispatchEvent(focusEvent);
                }
              }, 10);
            } else if (typeof shortcut === 'object') {
              const { callback, ctrlKey, altKey, shiftKey } = shortcut;
              const modifiersMatch = 
                (!ctrlKey || event.ctrlKey) &&
                (!altKey || event.altKey) &&
                (!shiftKey || event.shiftKey);
              
              if (modifiersMatch) {
                event.preventDefault();
                const result = callback(event);
                
                // Aguarda um pequeno delay para o elemento focar, então dispara evento de foco
                setTimeout(() => {
                  if (document.activeElement) {
                    const focusEvent = new FocusEvent('focus', { bubbles: true });
                    document.activeElement.dispatchEvent(focusEvent);
                  }
                }, 10);
              }
            }
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [enabled, onEscape, onEnter, onTab, onArrowUp, onArrowDown, onArrowLeft, onArrowRight, shortcuts]);

  // Retorna uma função para adicionar atributos de acessibilidade a elementos
  const getAriaProps = (role = 'region', label = '') => ({
    role,
    'aria-label': label,
    tabIndex: 0,
  });

  return { getAriaProps };
};

export { useKeyboardNavigation };
export default useKeyboardNavigation;
