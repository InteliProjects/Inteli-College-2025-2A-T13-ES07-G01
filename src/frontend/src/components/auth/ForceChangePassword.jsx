import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { confirmNewPassword } from '../../services/authService';
import { useAuth } from '../../contexts/AuthContext';
import styles from '../auth/Login.module.css'; // Reutilizar estilos do login

const ForceChangePassword = () => {
	// Requisitos de senha
	const passwordRequirements = [
		{
			label: 'Mínimo 8 caracteres',
			test: (pw) => pw.length >= 8
		},
		{
			label: 'Pelo menos 1 letra',
			test: (pw) => /[a-zA-Z]/.test(pw)
		},
		{
			label: 'Pelo menos 1 número',
			test: (pw) => /\d/.test(pw)
		},
		{
			label: 'Pelo menos 1 caractere especial (!@#$%^&*)',
			test: (pw) => /[!@#$%^&*]/.test(pw)
		}
	];
	const navigate = useNavigate();
	const location = useLocation();
	const { login } = useAuth();
	const [formData, setFormData] = useState({
		fullName: '',
		newPassword: '',
		confirmPassword: ''
	});

	// Estado para mostrar/ocultar senha
	const [showNewPassword, setShowNewPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const [errors, setErrors] = useState({});
	const [touched, setTouched] = useState({});
	const [isLoading, setIsLoading] = useState(false);

	// Verificar se temos dados do usuário (vindos do login)
	const userEmail = location.state?.email || 'usuário';

	// Função para validar nome completo
	const validateFullName = (name) => {
		if (!name) {
			return 'Nome completo é obrigatório';
		}
		if (name.trim().length < 2) {
			return 'Nome deve ter pelo menos 2 caracteres';
		}
		return '';
	};

	// Função para validar senha
	const validatePassword = (password) => {
		if (!password) {
			return 'Nova senha é obrigatória';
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
		if (!/(?=.*[!@#$%^&*])/.test(password)) {
			return 'Senha deve conter pelo menos um caractere especial (!@#$%^&*)';
		}
		return '';
	};

	// Função para validar confirmação de senha
	const validateConfirmPassword = (confirmPassword) => {
		if (!confirmPassword) {
			return 'Confirmação de senha é obrigatória';
		}
		if (confirmPassword !== formData.newPassword) {
			return 'Senhas não coincidem';
		}
		return '';
	};

	// Função para validar todos os campos
	const validateForm = () => {
		const newErrors = {};
		newErrors.fullName = validateFullName(formData.fullName);
		newErrors.newPassword = validatePassword(formData.newPassword);
		newErrors.confirmPassword = validateConfirmPassword(formData.confirmPassword);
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
			let fieldError = '';
			if (name === 'fullName') {
				fieldError = validateFullName(value);
			} else if (name === 'newPassword') {
				fieldError = validatePassword(value);
			} else if (name === 'confirmPassword') {
				fieldError = validateConfirmPassword(value);
			}
			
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

		let fieldError = '';
		if (name === 'fullName') {
			fieldError = validateFullName(value);
		} else if (name === 'newPassword') {
			fieldError = validatePassword(value);
		} else if (name === 'confirmPassword') {
			fieldError = validateConfirmPassword(value);
		}
		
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
			fullName: true,
			newPassword: true,
			confirmPassword: true
		});

		// Validar todos os campos
		const newErrors = validateForm();
		setErrors(newErrors);

		// Verificar se há erros
		const hasErrors = Object.values(newErrors).some(error => error !== '');
		
		if (!hasErrors) {
			setIsLoading(true);
			
			try {
				// Confirmar nova senha com AWS Cognito
				const result = await confirmNewPassword(formData.newPassword, userEmail, formData.fullName);
				
				if (result.success) {
					console.log('Senha alterada com sucesso!', result.user);
					
					// Atualizar o contexto de autenticação
					login({ email: userEmail, name: formData.fullName, ...result.user });
					
					// Redirecionar para dashboard
					navigate('/dashboard', { replace: true });
				} else {
					// Mostrar erro
					setErrors({
						general: result.error || 'Erro ao alterar senha. Tente novamente.'
					});
				}
			} catch (error) {
				console.error('Erro inesperado ao alterar senha:', error);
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
				<section className={styles.card} aria-labelledby="change-password-title">
					<div className={styles.headerIcon}>🔐</div>
					<h1 id="change-password-title" className={styles.title}>Alteração de Senha Obrigatória</h1>
					<p className={styles.subtitle}>
						Olá! Por segurança, você precisa alterar sua senha temporária<br/>
						antes de acessar sua conta.
					</p>
					<form className={styles.form} onSubmit={handleSubmit}>
						{/* Mostrar erro geral */}
						{errors.general && (
							<div className={styles.errorMessage} role="alert">
								❌ {errors.general}
							</div>
						)}
						
						<label className={styles.label} htmlFor="fullName">
							👤 Nome Completo
						</label>
						<div className={styles.inputContainer}>
							<input
								className={`${styles.input} ${errors.fullName && touched.fullName ? styles.inputError : ''}`}
								type="text"
								id="fullName"
								name="fullName"
								placeholder="Seu nome completo"
								autoComplete="name"
								value={formData.fullName}
								onChange={handleInputChange}
								onBlur={handleInputBlur}
								required
							/>
							{errors.fullName && touched.fullName && (
								<span className={styles.errorMessage} role="alert">
									{errors.fullName}
								</span>
							)}
						</div>

						{/* Campo Nova Senha */}
						<label className={styles.label} htmlFor="newPassword">
							🔑 Nova Senha
						</label>
						<div className={styles.inputContainer}>
							<div className={styles.passwordWrapper}>
								<input
									className={`${styles.input} ${errors.newPassword && touched.newPassword ? styles.inputError : ''}`}
									type={showNewPassword ? 'text' : 'password'}
									id="newPassword"
									name="newPassword"
									placeholder="Senha nova"
									autoComplete="new-password"
									value={formData.newPassword}
									onChange={handleInputChange}
									onBlur={handleInputBlur}
									required
								/>
								<button
									type="button"
									aria-label={showNewPassword ? 'Ocultar senha' : 'Mostrar senha'}
									onClick={() => setShowNewPassword((prev) => !prev)}
									className={styles.showPasswordBtn}
								>
									{showNewPassword ? '\u{1F441}\u{FE0E}' : '\u{1F441}\u{FE0E}'}
								</button>
							</div>
							{errors.newPassword && touched.newPassword && (
								<span className={styles.errorMessage} role="alert">
									{errors.newPassword}
								</span>
							)}
						</div>

						{/* Campo Confirmar Senha */}
						<label className={styles.label} htmlFor="confirmPassword">
							🔒 Confirmar Nova Senha
						</label>
						<div className={styles.inputContainer}>
							<div className={styles.passwordWrapper}>
								<input
									className={`${styles.input} ${errors.confirmPassword && touched.confirmPassword ? styles.inputError : ''}`}
									type={showConfirmPassword ? 'text' : 'password'}
									id="confirmPassword"
									name="confirmPassword"
									placeholder="Digite novamente"
									autoComplete="new-password"
									value={formData.confirmPassword}
									onChange={handleInputChange}
									onBlur={handleInputBlur}
									required
								/>
								<button
									type="button"
									aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
									onClick={() => setShowConfirmPassword((prev) => !prev)}
									className={styles.showPasswordBtn}
								>
									{showConfirmPassword ? '\u{1F441}\u{FE0E}' : '\u{1F441}\u{FE0E}'}
								</button>
							</div>
							{errors.confirmPassword && touched.confirmPassword && (
								<span className={styles.errorMessage} role="alert">
									{errors.confirmPassword}
								</span>
							)}
						</div>

						{/* Botão */}
						<button 
							type="submit" 
							className={styles.button}
							disabled={isLoading}
						>
							{isLoading ? 'Alterando senha...' : 'Alterar Senha'}
						</button>
						
						{/* Requisitos da senha dinâmicos */}
						<div className={styles.passwordRequirements}>
							<div className={styles.requirementsTitle}>
								ℹ️ Requisitos da senha:
							</div>
							<ul className={styles.requirementsList}>
								{passwordRequirements.map((req, idx) => {
									const met = req.test(formData.newPassword);
									const showError = errors.newPassword && touched.newPassword && !met;
									return (
										<li key={idx} className={`${styles.requirement} ${
											met ? styles.requirementMet : showError ? styles.requirementError : ''
										}`}>
											{met ? '✔️' : showError ? '❌' : '•'} {req.label}
										</li>
									);
								})}
							</ul>
						</div>
					</form>
				</section>
			</main>
		</div>
	);
};

export default ForceChangePassword;