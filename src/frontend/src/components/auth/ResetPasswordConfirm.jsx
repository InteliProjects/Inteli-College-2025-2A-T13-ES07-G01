import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { forgotPasswordSubmit } from '../../services/authService';
import styles from './Login.module.css';

const ResetPasswordConfirm = () => {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
      const result = await forgotPasswordSubmit(email, code, newPassword);
      if (result.success) {
        setSuccess('Senha redefinida com sucesso! Faça login.');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(result.error || 'Erro ao redefinir senha.');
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
        <section className={styles.card} aria-labelledby="reset-title">
          <h1 id="reset-title" className={styles.title}>Confirmar Recuperação</h1>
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
            
            <label className={styles.label} htmlFor="code">Código recebido</label>
            <div className={styles.inputContainer}>
              <input
                className={styles.input}
                type="text"
                id="code"
                name="code"
                placeholder="Código recebido"
                value={code}
                onChange={e => setCode(e.target.value)}
                required
              />
            </div>
            
            <label className={styles.label} htmlFor="newPassword">Nova senha</label>
            <div className={styles.inputContainer}>
              <div className={styles.passwordWrapper}>
                <input
                  className={styles.input}
                  type={showPassword ? 'text' : 'password'}
                  id="newPassword"
                  name="newPassword"
                  placeholder="Nova senha"
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className={styles.showPasswordBtn}
                >
                  {showPassword ? '\u{1F441}\u{FE0E}' : '\u{1F441}\u{FE0E}'}
                </button>
              </div>
            </div>
            
            <button 
              type="submit" 
              className={styles.button} 
              disabled={isLoading}
            >
              {isLoading ? 'Enviando...' : 'Redefinir senha'}
            </button>
            
            <div className={styles.linksRow}>
              <button type="button" className={styles.link} onClick={() => navigate('/login')}>Voltar ao login</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
};

export default ResetPasswordConfirm;
