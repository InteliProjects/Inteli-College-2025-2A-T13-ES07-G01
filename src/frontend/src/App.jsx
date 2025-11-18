import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Upload from "./components/pages/Upload/Upload";
import Noticias from "./components/pages/News/News";
import Login from "./components/auth/Login";
import ResetPasswordConfirm from "./components/auth/ResetPasswordConfirm";
import ForgotPassword from "./components/auth/ForgotPassword";
import ForceChangePassword from "./components/auth/ForceChangePassword";
import DashboardPage from "./components/pages/Dashboard";
import AtendimentosPage from "./components/pages/Atendimentos";
import ScreenReaderControl from "./components/common/ScreenReaderControl";

function App() {
  return (
    <BrowserRouter>
      <ScreenReaderControl />
      <Routes>
        {/* Rota para confirmação de recuperação de senha */}
        <Route 
          path="/reset-password-confirm" 
          element={
            <PublicRoute>
              <ResetPasswordConfirm />
            </PublicRoute>
          }
        />
        {/* Rota de recuperação de senha */}
        <Route 
          path="/forgot-password" 
          element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          }
        />
        {/* Rota pública - só acessa se não estiver logado */}
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        
        {/* Rota para mudança de senha obrigatória */}
        <Route 
          path="/force-change-password" 
          element={<ForceChangePassword />} 
        />
        
        {/* Rotas protegidas - só acessa se estiver logado */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/upload" 
          element={
            <ProtectedRoute>
              <Upload />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/noticias" 
          element={
            <ProtectedRoute>
              <Noticias />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/atendimentos" 
          element={
            <ProtectedRoute>
              <AtendimentosPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Rota padrão - redireciona para dashboard se logado, login se não */}
        <Route 
          path="/" 
          element={<Navigate to="/dashboard" replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
