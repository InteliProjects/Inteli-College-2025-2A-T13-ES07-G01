import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { getCurrentUser, signOut } from '../services/authService';

// Estado inicial
const initialState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
};

// Actions
const authActions = {
  SET_LOADING: 'SET_LOADING',
  SET_USER: 'SET_USER',
  LOGOUT: 'LOGOUT',
};

// Reducer
function authReducer(state, action) {
  switch (action.type) {
    case authActions.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case authActions.SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      };
    case authActions.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };
    default:
      return state;
  }
}

// Context
const AuthContext = createContext();

// Provider
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Verificar se usuário está logado ao carregar a aplicação
  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const result = await getCurrentUser();
      if (result.success) {
        dispatch({ type: authActions.SET_USER, payload: result.user });
      } else {
        dispatch({ type: authActions.SET_USER, payload: null });
      }
    } catch (error) {
      console.error('Erro ao verificar autenticação:', error);
      dispatch({ type: authActions.SET_USER, payload: null });
    }
  };

  const login = (user) => {
    dispatch({ type: authActions.SET_USER, payload: user });
  };

  const logout = async () => {
    try {
      await signOut();
      dispatch({ type: authActions.LOGOUT });
      return { success: true };
    } catch (error) {
      console.error('Erro no logout:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    ...state,
    login,
    logout,
    checkAuthState,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook para usar o contexto
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}