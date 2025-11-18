import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { forgotPassword } from '../../services/authService';
import styles from './Login.module.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);
    try {
  const result = await forgotPassword(email);
      if (result.success) {
        setSuccess('Enviamos um e-mail com instruções para redefinir sua senha.');
      } else {
        setError(result.error || 'Erro ao solicitar redefinição.');
      }
    } catch (err) {
      setError('Erro inesperado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay} aria-hidden="true" />
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="forgot-title">
          <h1 id="forgot-title" className={styles.title}>Recuperar Senha</h1>
          <form className={styles.form} onSubmit={handleSubmit}>
            {error && <div className={styles.errorMessage} role="alert">{error}</div>}
            {success && <div className={styles.successMessage} role="alert">{success}</div>}
            
            <label className={styles.label} htmlFor="email">E-mail</label>
            <div className={styles.inputContainer}>
              <input
                className={styles.input}
                type="email"
                id="email"
                name="email"
                placeholder="Digite seu e-mail"
                autoComplete="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            
            <button 
              type="submit" 
              className={styles.button} 
              disabled={isLoading}
            >
              {isLoading ? 'Enviando...' : 'Enviar código de recuperação'}
            </button>
            
            <div className={styles.linksRow}>
              <button type="button" className={styles.link} onClick={() => navigate('/reset-password-confirm')}>Já tenho o código</button>
            </div>
            <div className={styles.linksRow}>
              <button type="button" className={styles.link} onClick={() => navigate('/login')}>Voltar ao login</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
};

export default ForgotPassword;
