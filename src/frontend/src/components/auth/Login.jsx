import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
// Para testar sem AWS, descomente a linha abaixo e comente a atual:
// import { signIn } from '../../services/authService-mock';
import { signIn } from '../../services/authService';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Login.module.css';

const Login = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { login } = useAuth();
	const [formData, setFormData] = useState({
		email: '',
		password: ''
	});

	const [showPassword, setShowPassword] = useState(false);

	const [errors, setErrors] = useState({});
	const [touched, setTouched] = useState({});
	const [isLoading, setIsLoading] = useState(false);

	// Manipulador de teclado para ESC (limpar formulário)
	React.useEffect(() => {
		const handleKeyDown = (e) => {
			// ESC limpa o formulário e erros
			if (e.key === 'Escape') {
				setFormData({ email: '', password: '' });
				setErrors({});
				setTouched({});
				setShowPassword(false);
			}
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	}, []);

	// Função para validar email
	const validateEmail = (email) => {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!email) {
			return 'Email é obrigatório';
		}
		if (!emailRegex.test(email)) {
			return 'Email deve ter um formato válido';
		}
		return '';
	};

	// Função para validar senha
	const validatePassword = (password) => {
		if (!password) {
			return 'Senha é obrigatória';
		}
		if (password.length < 8) {
			return 'Senha deve ter pelo menos 8 caracteres';
		}
		if (!/(?=.*[a-zA-Z])/.test(password)) {
			return 'Senha deve conter pelo menos uma letra';
		}
		if (!/(?=.*\d)/.test(password)) {
			return 'Senha deve conter pelo menos um número';
		}
		return '';
	};

	// Função para validar todos os campos
	const validateForm = () => {
		const newErrors = {};
		newErrors.email = validateEmail(formData.email);
		newErrors.password = validatePassword(formData.password);
		return newErrors;
	};

	// Manipular mudanças nos campos
	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: value
		}));

		// Validar em tempo real se o campo já foi tocado
		if (touched[name]) {
			const fieldError = name === 'email' ? validateEmail(value) : validatePassword(value);
			setErrors(prev => ({
				...prev,
				[name]: fieldError
			}));
		}
	};

	// Manipular blur (quando o usuário sai do campo)
	const handleInputBlur = (e) => {
		const { name, value } = e.target;
		setTouched(prev => ({
			...prev,
			[name]: true
		}));

		const fieldError = name === 'email' ? validateEmail(value) : validatePassword(value);
		setErrors(prev => ({
			...prev,
			[name]: fieldError
		}));
	};

	// Manipular submit do formulário
	const handleSubmit = async (e) => {
		e.preventDefault();
		
		// Marcar todos os campos como tocados
		setTouched({
			email: true,
			password: true
		});

		// Validar todos os campos
		const newErrors = validateForm();
		setErrors(newErrors);

		// Verificar se há erros
		const hasErrors = Object.values(newErrors).some(error => error !== '');
		
		if (!hasErrors) {
			setIsLoading(true);
			
			try {
				// Realizar login com AWS Cognito
				const result = await signIn(formData.email, formData.password);
				
				if (result.success) {
					console.log('✅ Login realizado com sucesso!', result.user);
					console.log('📧 Email do usuário:', formData.email);
					console.log('🔐 Status da autenticação:', result);
					
					// Atualizar o contexto de autenticação
					login(result.user);
					
					// Redirecionar para a página que o usuário tentou acessar ou dashboard
					const redirectTo = location.state?.from?.pathname || '/dashboard';
					navigate(redirectTo, { replace: true });
				} else if (result.requiresNewPassword) {
					// Usuário precisa alterar senha temporária
					console.log('🔐 Redirecionando para mudança de senha obrigatória');
					navigate('/force-change-password', { 
						state: { email: formData.email },
						replace: true 
					});
				} else {
					// Mostrar erro de autenticação
					setErrors({
						general: result.error || 'Erro no login. Verifique suas credenciais.'
					});
				}
			} catch (error) {
				console.error('Erro inesperado no login:', error);
				setErrors({
					general: 'Erro inesperado. Tente novamente.'
				});
			} finally {
				setIsLoading(false);
			}
		}
	};

	return (
		<div className={styles.page}>
			<div className={styles.overlay} aria-hidden="true" />
			<main className={styles.main}>
				<section className={styles.card} aria-labelledby="login-title">
					<h1 id="login-title" className={styles.title}>LOGIN</h1>
					<form className={styles.form} aria-describedby="login-help" onSubmit={handleSubmit}>
						{/* Mostrar erro geral de autenticação */}
						{errors.general && (
							<div className={styles.errorMessage} role="alert" style={{ marginBottom: '1rem', textAlign: 'center' }}>
								{errors.general}
							</div>
						)}
						
						<label className={styles.label} htmlFor="email">E-mail</label>
						<div className={styles.inputContainer}>
							<input
								className={`${styles.input} ${errors.email && touched.email ? styles.inputError : ''}`}
								type="email"
								id="email"
								name="email"
								placeholder="E-mail"
								autoComplete="email"
								value={formData.email}
								onChange={handleInputChange}
								onBlur={handleInputBlur}
								required
							/>
							{errors.email && touched.email && (
								<span className={styles.errorMessage} role="alert">{errors.email}</span>
							)}
						</div>

					<label className={styles.label} htmlFor="password">Senha</label>
					<div className={styles.inputContainer}>
						<div className={styles.passwordWrapper}>
							<input
								className={`${styles.input} ${errors.password && touched.password ? styles.inputError : ''}`}
								type={showPassword ? 'text' : 'password'}
								id="password"
								name="password"
								placeholder="Senha"
								autoComplete="current-password"
								value={formData.password}
								onChange={handleInputChange}
								onBlur={handleInputBlur}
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
						{errors.password && touched.password && (
							<span className={styles.errorMessage} role="alert">{errors.password}</span>
						)}
					</div>									<div className={styles.linksRow} id="login-help">
											<button
												type="button"
												className={styles.link}
												onClick={() => navigate('/forgot-password')}
											>
												Esqueceu sua senha?
											</button>
									</div>

									<button 
										type="submit" 
										className={styles.button}
										disabled={isLoading}
									>
										{isLoading ? 'Entrando...' : 'Login'}
									</button>
					</form>
				</section>
			</main>
		</div>
	);
};

export default Login;


