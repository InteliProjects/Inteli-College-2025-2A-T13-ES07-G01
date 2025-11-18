import { signUp as amplifySignUp, signIn as amplifySignIn, signOut as amplifySignOut, getCurrentUser as amplifyGetCurrentUser, confirmSignUp as amplifyConfirmSignUp, resetPassword, confirmResetPassword, confirmSignIn } from 'aws-amplify/auth'

// Criar usuário (cadastro)
export async function signUp(email, password) {
  try {
    const { user } = await amplifySignUp({
      username: email,
      password,
      options: {
        userAttributes: { 
          email 
        },
      }
    })
    console.log('Usuário criado:', user)
    return { success: true, user, message: 'Usuário criado com sucesso! Verifique seu email.' }
  } catch (error) {
    console.error('Erro no cadastro:', error)
    return { success: false, error: error.message }
  }
}

// Confirmar cadastro (código de verificação por email)
export async function confirmSignUp(email, confirmationCode) {
  try {
    await amplifyConfirmSignUp({
      username: email,
      confirmationCode
    })
    console.log('Cadastro confirmado')
    return { success: true, message: 'Cadastro confirmado com sucesso!' }
  } catch (error) {
    console.error('Erro na confirmação:', error)
    return { success: false, error: error.message }
  }
}

// Login
export async function signIn(email, password) {
  try {
    const result = await amplifySignIn({
      username: email,
      password
    })
    
    console.log('Resultado completo do login:', result);
    
    // Verificar se precisa trocar a senha (usuário com senha temporária)
    if (result.nextStep?.signInStep === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED') {
      console.log('👤 Usuário precisa alterar senha (senha temporária)');
      return { 
        success: false, 
        requiresNewPassword: true,
        user: { email },
        message: 'É necessário alterar sua senha antes de continuar.' 
      }
    }
    
    // Login bem-sucedido
    if (result.isSignedIn) {
      console.log('✅ Login realizado com sucesso:', result);
      return { success: true, user: { email }, message: 'Login realizado com sucesso!' }
    }
    
    // Outros casos (MFA, etc.)
    return { success: false, error: 'Login não completado. Verifique os requisitos.' }
    
  } catch (error) {
    console.error('Erro no login:', error)
    return { success: false, error: error.message }
  }
}

// Confirmar nova senha (para usuários com senha temporária)
export async function confirmNewPassword(newPassword, email = null, fullName = null) {
  try {
    console.log('Confirmando nova senha para:', email, 'Nome:', fullName);
    
    // Com userAttributes obrigatórios (apenas nome completo, não email)
    if (fullName) {
      const result = await confirmSignIn({
        challengeResponse: newPassword,
        options: {
          userAttributes: {
            name: fullName.trim()
            // NÃO incluir email aqui - ele já está definido
          }
        }
      })
      
      console.log('Nova senha confirmada com nome completo:', result)
      
      if (result.isSignedIn) {
        console.log('✅ Login completado após troca de senha');
        try {
          const currentUser = await getCurrentUser();
          return { 
            success: true, 
            user: currentUser.success ? currentUser.user : { email, name: fullName }, 
            message: 'Senha alterada com sucesso!' 
          }
        } catch (userError) {
          return { 
            success: true, 
            user: { email, name: fullName }, 
            message: 'Senha alterada com sucesso!' 
          }
        }
      }
      
      return { success: false, error: 'Falha ao completar alteração de senha' }
    }
    
    // Fallback: tentativa sem atributos (caso não tenhamos nome completo)
    console.log('Tentando sem nome completo...');
    const result = await confirmSignIn({
      challengeResponse: newPassword
    })
    
    console.log('Nova senha confirmada sem atributos:', result)
    
    if (result.isSignedIn) {
      console.log('✅ Login completado após troca de senha');
      const currentUser = await getCurrentUser();
      return { 
        success: true, 
        user: currentUser.success ? currentUser.user : { email: email || 'usuário' }, 
        message: 'Senha alterada com sucesso!' 
      }
    }
    
    return { success: false, error: 'Falha ao completar alteração de senha' }
    
  } catch (error) {
    console.error('Erro ao confirmar nova senha:', error)
    return { success: false, error: error.message }
  }
}

// Logout
export async function signOut() {
  try {
    await amplifySignOut()
    console.log('Usuário deslogado')
    return { success: true, message: 'Logout realizado com sucesso!' }
  } catch (error) {
    console.error('Erro no logout:', error)
    return { success: false, error: error.message }
  }
}

// Verificar se usuário está logado
export async function getCurrentUser() {
  try {
    const user = await amplifyGetCurrentUser()
    return { success: true, user }
  } catch (error) {
    console.log('Usuário não está logado')
    return { success: false, error: 'Usuário não autenticado' }
  }
}

// Solicitar reset de senha
export async function forgotPassword(email) {
  try {
    await resetPassword({ username: email })
    return { success: true, message: 'Código de recuperação enviado para o email!' }
  } catch (error) {
    console.error('Erro ao solicitar reset:', error)
    return { success: false, error: error.message }
  }
}

// Confirmar reset de senha
export async function forgotPasswordSubmit(email, confirmationCode, newPassword) {
  try {
    await confirmResetPassword({
      username: email,
      confirmationCode,
      newPassword
    })
    return { success: true, message: 'Senha alterada com sucesso!' }
  } catch (error) {
    console.error('Erro ao confirmar reset:', error)
    return { success: false, error: error.message }
  }
}