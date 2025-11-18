// Versão de teste simples sem AWS Cognito
// Use este arquivo se houver problemas com Amplify

export async function signUp(email, password) {
  // Simulação para teste
  console.log('SignUp simulado:', { email, password })
  return { success: true, message: 'Usuário criado com sucesso! (simulado)' }
}

export async function signIn(email, password) {
  // Simulação para teste - aceita qualquer email/senha válida
  console.log('Login simulado:', { email, password })
  
  // Simula delay de rede
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  if (email && password && password.length >= 8) {
    return { 
      success: true, 
      user: { email, username: email },
      message: 'Login realizado com sucesso! (simulado)' 
    }
  } else {
    return { 
      success: false, 
      error: 'Email ou senha inválidos (simulação)' 
    }
  }
}

export async function signOut() {
  console.log('Logout simulado')
  return { success: true, message: 'Logout realizado com sucesso! (simulado)' }
}

export async function getCurrentUser() {
  // Para teste, sempre retorna que não há usuário logado
  return { success: false, error: 'Usuário não autenticado (simulado)' }
}

export async function confirmSignUp(email, confirmationCode) {
  console.log('ConfirmSignUp simulado:', { email, confirmationCode })
  return { success: true, message: 'Cadastro confirmado com sucesso! (simulado)' }
}

export async function forgotPassword(email) {
  console.log('ForgotPassword simulado:', { email })
  return { success: true, message: 'Código de recuperação enviado! (simulado)' }
}

export async function forgotPasswordSubmit(email, confirmationCode, newPassword) {
  console.log('ForgotPasswordSubmit simulado:', { email, confirmationCode })
  return { success: true, message: 'Senha alterada com sucesso! (simulado)' }
}