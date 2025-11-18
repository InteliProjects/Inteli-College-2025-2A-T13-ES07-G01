import { useEffect, useCallback, useRef, useState } from "react";

/**
 * Hook customizado para Text-to-Speech (Screen Reader integrado)
 * Fornece funcionalidades de leitura de tela usando Web Speech API
 * @version 1.1.0 - Com suporte a carregamento de vozes
 */
export const useTextToSpeech = (options = {}) => {
  const {
    enabled = true,
    lang = "pt-BR",
    rate = 1.0, // Velocidade (0.1 a 10)
    pitch = 1.0, // Tom (0 a 2)
    volume = 1.0, // Volume (0 a 1)
    autoRead = false, // Ler automaticamente mudanças de foco
  } = options;

  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const utteranceRef = useRef(null);
  const currentTextRef = useRef("");

  // Verifica suporte à Web Speech API e carrega vozes
  useEffect(() => {
    if ("speechSynthesis" in window) {
      setIsSupported(true);
      
      // Carrega vozes disponíveis
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          setVoicesLoaded(true);
        }
      };
      
      // Tenta carregar imediatamente
      loadVoices();
      
      // E também escuta o evento de carregamento (alguns browsers precisam disso)
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  // Função para falar um texto
  const speak = useCallback(
    (text, customOptions = {}) => {
      if (!isSupported || !enabled) return;
      
      // Valida e limpa o texto
      const cleanText = text?.toString().trim();
      if (!cleanText) return;

      // Aguarda carregamento de vozes se necessário
      if (!voicesLoaded) {
        // Tenta carregar vozes novamente
        window.speechSynthesis.getVoices();
        // Se ainda não tiver vozes, agenda para tentar novamente
        setTimeout(() => speak(cleanText, customOptions), 100);
        return;
      }

      try {
        // Cancela qualquer fala em andamento
        window.speechSynthesis.cancel();

        // Pequeno delay para evitar conflitos
        setTimeout(() => {
          // Cria nova utterance
          const utterance = new SpeechSynthesisUtterance(cleanText);
          utterance.lang = customOptions.lang || lang;
          utterance.rate = customOptions.rate || rate;
          utterance.pitch = customOptions.pitch || pitch;
          utterance.volume = customOptions.volume || volume;

          utterance.onstart = () => {
            setIsSpeaking(true);
            setIsPaused(false);
            currentTextRef.current = cleanText;
          };

          utterance.onend = () => {
            setIsSpeaking(false);
            setIsPaused(false);
            currentTextRef.current = "";
          };

          utterance.onerror = (event) => {
            // Ignora erros de 'interrupted' e 'canceled' (são normais)
            if (event.error !== 'interrupted' && event.error !== 'canceled') {
              console.warn("TTS Error:", event.error, event);
            }
            setIsSpeaking(false);
            setIsPaused(false);
          };

          utteranceRef.current = utterance;
          window.speechSynthesis.speak(utterance);
        }, 10);
      } catch (error) {
        console.error("TTS Exception:", error);
        setIsSpeaking(false);
        setIsPaused(false);
      }
    },
    [isSupported, enabled, voicesLoaded, lang, rate, pitch, volume]
  );

  // Função para pausar a fala
  const pause = useCallback(() => {
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, []);

  // Função para retomar a fala
  const resume = useCallback(() => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, []);

  // Função para parar a fala
  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    currentTextRef.current = "";
  }, []);

  // Função para ler o conteúdo de um elemento
  const readElement = useCallback(
    (element) => {
      if (!element) return;

      let textToRead = "";

      // Tenta obter o aria-label primeiro
      if (element.getAttribute("aria-label")) {
        textToRead = element.getAttribute("aria-label");
      }
      // Depois tenta o title
      else if (element.title) {
        textToRead = element.title;
      }
      // Depois o alt (para imagens)
      else if (element.alt) {
        textToRead = element.alt;
      }
      // Finalmente o textContent (limitado a 200 caracteres)
      else {
        const content = element.textContent || element.innerText || "";
        textToRead = content.length > 200 ? content.substring(0, 200) + "..." : content;
      }

      // Adiciona informação do tipo de elemento
      const role = element.getAttribute("role") || element.tagName.toLowerCase();
      let prefix = "";

      switch (role) {
        case "button":
          prefix = "Botão: ";
          break;
        case "link":
        case "a":
          prefix = "Link: ";
          break;
        case "heading":
        case "h1":
        case "h2":
        case "h3":
          prefix = "Título: ";
          break;
        case "textbox":
        case "input":
          prefix = "Campo de texto: ";
          break;
        case "searchbox":
          prefix = "Campo de busca: ";
          break;
        case "navigation":
        case "nav":
          prefix = "Navegação: ";
          break;
        default:
          prefix = "";
      }

      // Adiciona estado se estiver desabilitado ou selecionado
      let suffix = "";
      if (element.disabled || element.getAttribute("aria-disabled") === "true") {
        suffix = " (desabilitado)";
      } else if (element.getAttribute("aria-selected") === "true") {
        suffix = " (selecionado)";
      } else if (element.getAttribute("aria-current") === "page") {
        suffix = " (página atual)";
      }

      const fullText = prefix + textToRead.trim() + suffix;
      if (fullText) {
        speak(fullText);
      }
    },
    [speak]
  );

  // Auto-leitura em mudanças de foco
  useEffect(() => {
    console.log('🔧 TTS AutoRead Effect montado:', { autoRead, isSupported, enabled });
    
    if (!autoRead || !isSupported || !enabled) {
      console.log('⚠️ TTS AutoRead DESATIVADO:', { autoRead, isSupported, enabled });
      return;
    }

    const handleFocus = (event) => {
      const element = event.target;
      
      console.log('🎯 FOCUS EVENT:', {
        tag: element.tagName,
        role: element.getAttribute('role'),
        ariaLabel: element.getAttribute('aria-label'),
        className: element.className,
        text: element.textContent?.substring(0, 50)
      });
      
      // Ignora elementos que definitivamente não devem ser lidos
      const ignoreElements = ['HTML', 'BODY', 'SCRIPT', 'STYLE', 'META', 'LINK'];
      if (ignoreElements.includes(element.tagName)) {
        console.log('❌ Elemento ignorado:', element.tagName);
        return;
      }
      
      // Lista de elementos interativos que devem ser lidos
      const interactiveElements = ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT', 'DETAILS', 'SUMMARY'];
      const interactiveRoles = ['button', 'link', 'textbox', 'searchbox', 'tab', 'menuitem', 'option', 'navigation'];
      const hasInteractiveRole = element.getAttribute('role') && interactiveRoles.includes(element.getAttribute('role'));
      
      // Verifica se tem aria-label ou conteúdo relevante
      const hasAriaLabel = element.hasAttribute('aria-label') && element.getAttribute('aria-label').trim();
      const hasFocusableContent = element.hasAttribute('tabindex');
      
      const shouldRead = interactiveElements.includes(element.tagName) || hasInteractiveRole || hasFocusableContent || hasAriaLabel;
      
      console.log('🔍 Verificação:', {
        isButton: element.tagName === 'BUTTON',
        hasRole: hasInteractiveRole,
        hasAriaLabel,
        hasTabindex: hasFocusableContent,
        shouldRead
      });
      
      // Lê se for:
      // 1. Elemento interativo nativo
      // 2. Tem role interativa
      // 3. Tem tabindex (focável)
      // 4. Tem aria-label (indicando que deve ser anunciado)
      if (shouldRead) {
        console.log('✅ VAI LER!');
        // Pequeno delay para garantir que o foco foi aplicado
        setTimeout(() => {
          readElement(element);
        }, 50);
      } else {
        console.log('⛔ NÃO vai ler');
      }
    };

    document.addEventListener("focus", handleFocus, true);

    return () => {
      document.removeEventListener("focus", handleFocus, true);
    };
  }, [autoRead, isSupported, enabled, readElement]);

  // Limpa ao desmontar
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    isSupported,
    isSpeaking,
    isPaused,
    speak,
    pause,
    resume,
    stop,
    readElement,
    currentText: currentTextRef.current,
  };
};

export default useTextToSpeech;
