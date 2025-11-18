import { useState, useEffect } from "react";
import { Volume2, VolumeX, Pause, Play, Settings, X } from "lucide-react";
import useTextToSpeech from "../../hooks/useTextToSpeech";
import styles from "./ScreenReaderControl.module.css";

/**
 * Componente de controle do Screen Reader (Text-to-Speech)
 * Permite ativar/desativar e configurar a leitura de tela
 */
const ScreenReaderControl = () => {
  const [isEnabled, setIsEnabled] = useState(() => {
    const saved = localStorage.getItem("screenReaderEnabled");
    return saved ? JSON.parse(saved) : false;
  });

  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("screenReaderSettings");
    return saved
      ? JSON.parse(saved)
      : {
          rate: 1.0,
          pitch: 1.0,
          volume: 1.0,
          autoRead: true,
        };
  });

  const tts = useTextToSpeech({
    enabled: isEnabled,
    lang: "pt-BR",
    rate: settings.rate,
    pitch: settings.pitch,
    volume: settings.volume,
    autoRead: settings.autoRead,
  });

  // Salva preferências no localStorage
  useEffect(() => {
    localStorage.setItem("screenReaderEnabled", JSON.stringify(isEnabled));
  }, [isEnabled]);

  useEffect(() => {
    localStorage.setItem("screenReaderSettings", JSON.stringify(settings));
  }, [settings]);

  // Atalho de teclado Alt+R para ativar/desativar
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        toggleEnabled();
      }
      // ESC fecha o modal de configurações
      if (e.key === "Escape" && showSettings) {
        setShowSettings(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isEnabled, showSettings]);

  const toggleEnabled = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);

    if (newState) {
      tts.speak("Leitor de tela ativado");
    } else {
      tts.stop();
    }
  };

  const togglePlayPause = () => {
    if (tts.isSpeaking && !tts.isPaused) {
      tts.pause();
    } else if (tts.isPaused) {
      tts.resume();
    }
  };

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: parseFloat(value),
    }));
  };

  const handleAutoReadToggle = () => {
    setSettings((prev) => ({
      ...prev,
      autoRead: !prev.autoRead,
    }));
  };

  if (!tts.isSupported) {
    return null; // Não mostra o controle se não houver suporte
  }

  return (
    <>
      <div className={styles.container} role="complementary" aria-label="Controles do leitor de tela">
        {/* Botão principal de ativar/desativar */}
        <button
          onClick={toggleEnabled}
          className={`${styles.mainButton} ${isEnabled ? styles.active : ""}`}
          aria-label={isEnabled ? "Desativar leitor de tela" : "Ativar leitor de tela"}
          aria-pressed={isEnabled}
          title={isEnabled ? "Desativar leitor de tela (Alt+R)" : "Ativar leitor de tela (Alt+R)"}
        >
          {isEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        {/* Controles adicionais quando ativado */}
        {isEnabled && (
          <div className={styles.controls}>
            {/* Botão de Play/Pause */}
            {tts.isSpeaking && (
              <button
                onClick={togglePlayPause}
                className={styles.controlButton}
                aria-label={tts.isPaused ? "Retomar leitura" : "Pausar leitura"}
                title={tts.isPaused ? "Retomar" : "Pausar"}
              >
                {tts.isPaused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}

            {/* Botão de Stop */}
            {tts.isSpeaking && (
              <button
                onClick={tts.stop}
                className={styles.controlButton}
                aria-label="Parar leitura"
                title="Parar"
              >
                <VolumeX size={16} />
              </button>
            )}

            {/* Botão de configurações */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className={styles.controlButton}
              aria-label="Configurações do leitor de tela"
              aria-expanded={showSettings}
              title="Configurações"
            >
              <Settings size={16} />
            </button>
          </div>
        )}

        {/* Indicador de status */}
        {isEnabled && tts.isSpeaking && (
          <div className={styles.statusIndicator} aria-live="polite" aria-atomic="true">
            <span className={styles.pulse}></span>
            {tts.isPaused ? "Pausado" : "Lendo..."}
          </div>
        )}
      </div>

      {/* Modal de configurações */}
      {showSettings && isEnabled && (
        <div className={styles.settingsOverlay} onClick={() => setShowSettings(false)}>
          <div
            className={styles.settingsModal}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="settings-title"
            aria-modal="true"
          >
            <div className={styles.settingsHeader}>
              <h2 id="settings-title">Configurações do Leitor de Tela</h2>
              <button
                onClick={() => setShowSettings(false)}
                className={styles.closeButton}
                aria-label="Fechar configurações"
              >
                <X size={20} />
              </button>
            </div>

            <div className={styles.settingsContent}>
              {/* Velocidade */}
              <div className={styles.settingGroup}>
                <label htmlFor="rate-slider">
                  Velocidade: <strong>{settings.rate.toFixed(1)}x</strong>
                </label>
                <input
                  id="rate-slider"
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={settings.rate}
                  onChange={(e) => handleSettingChange("rate", e.target.value)}
                  className={styles.slider}
                  aria-label="Ajustar velocidade da fala"
                />
                <div className={styles.sliderLabels}>
                  <span>Lento</span>
                  <span>Rápido</span>
                </div>
              </div>

              {/* Tom */}
              <div className={styles.settingGroup}>
                <label htmlFor="pitch-slider">
                  Tom: <strong>{settings.pitch.toFixed(1)}</strong>
                </label>
                <input
                  id="pitch-slider"
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={settings.pitch}
                  onChange={(e) => handleSettingChange("pitch", e.target.value)}
                  className={styles.slider}
                  aria-label="Ajustar tom da voz"
                />
                <div className={styles.sliderLabels}>
                  <span>Grave</span>
                  <span>Agudo</span>
                </div>
              </div>

              {/* Volume */}
              <div className={styles.settingGroup}>
                <label htmlFor="volume-slider">
                  Volume: <strong>{Math.round(settings.volume * 100)}%</strong>
                </label>
                <input
                  id="volume-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.volume}
                  onChange={(e) => handleSettingChange("volume", e.target.value)}
                  className={styles.slider}
                  aria-label="Ajustar volume"
                />
                <div className={styles.sliderLabels}>
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Leitura automática */}
              <div className={styles.settingGroup}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={settings.autoRead}
                    onChange={handleAutoReadToggle}
                    aria-label="Ativar leitura automática ao focar elementos"
                  />
                  <span>Ler automaticamente ao focar elementos</span>
                </label>
                <p className={styles.helpText}>
                  Quando ativado, o sistema lerá automaticamente os elementos conforme você navega
                  com Tab ou clica neles.
                </p>
              </div>

              {/* Botão de teste */}
              <div className={styles.settingGroup}>
                <button
                  onClick={() =>
                    tts.speak(
                      "Este é um teste do leitor de tela com as configurações atuais. A velocidade, tom e volume foram ajustados conforme suas preferências."
                    )
                  }
                  className={styles.testButton}
                >
                  <Volume2 size={16} />
                  Testar Configurações
                </button>
              </div>
            </div>

            <div className={styles.settingsFooter}>
              <p>💡 Dica: Use Alt+R para ativar/desativar rapidamente o leitor de tela</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ScreenReaderControl;
