import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tempEmail, setTempEmail] = useState(() => {
    return localStorage.getItem('18smell_temp_email') || '';
  });

  // Check if user is logged in on mount
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const response = await authAPI.getMe();
        if (response.success && response.data) {
          setUser(response.data);
        }
      } catch (error) {
        // Not logged in or invalid token
        setUser(null);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  // Update temp email (for OTP page)
  const saveTempEmail = (email) => {
    setTempEmail(email);
    if (email) {
      localStorage.setItem('18smell_temp_email', email);
    } else {
      localStorage.removeItem('18smell_temp_email');
    }
  };

  // Register (sends OTP)
  const register = async (name, email, password) => {
    try {
      const response = await authAPI.register({ name, email, password });
      if (response.success) {
        saveTempEmail(email);
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Verify OTP
  const verifyOtp = async (otp) => {
    try {
      const response = await authAPI.verifyOtp({ email: tempEmail, otp });
      if (response.success) {
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
        setUser(response.user);
        saveTempEmail(''); // Clear temp email
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Resend OTP
  const resendOtp = async () => {
    try {
      const response = await authAPI.resendOtp({ email: tempEmail });
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      if (response.success) {
        if (response.token) {
          localStorage.setItem('token', response.token);
        }
        setUser(response.user);
      }
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Logout
  const logout = async () => {
    try {
      await authAPI.logout();
      localStorage.removeItem('token');
      setUser(null);
      saveTempEmail('');
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('token');
      setUser(null);
      saveTempEmail('');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        tempEmail,
        saveTempEmail,
        register,
        verifyOtp,
        resendOtp,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
