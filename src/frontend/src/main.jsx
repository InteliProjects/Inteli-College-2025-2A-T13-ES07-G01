import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Amplify } from 'aws-amplify'
import awsconfig from './aws-exports.js'
import { AuthProvider } from './contexts/AuthContext'

// Configurar AWS Amplify
try {
  Amplify.configure(awsconfig)
  console.log('✅ Amplify configurado com sucesso')
  console.log('Configuração:', awsconfig)
} catch (error) {
  console.error('❌ Erro ao configurar Amplify:', error)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
