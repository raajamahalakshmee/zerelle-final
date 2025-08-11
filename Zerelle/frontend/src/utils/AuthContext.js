import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  // Configure axios defaults
  const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';
  axios.defaults.baseURL = baseURL;
  axios.defaults.timeout = 10000; // 10 second timeout
  
  console.log('API Base URL:', baseURL);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await axios.get('/auth/me');
      // Backend returns the user object directly
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (emailOrUsername, password) => {
    try {
      console.log('Attempting login with:', emailOrUsername);
      const form = new URLSearchParams();
      form.append('username', emailOrUsername);
      form.append('password', password);
      
      const response = await axios.post('/auth/login', form, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });

      const { access_token } = response.data;
      if (!access_token) {
        throw new Error('No access token received');
      }
      
      setToken(access_token);
      localStorage.setItem('token', access_token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

      await fetchUser();
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      let errorMessage = 'Login failed';
      
      if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
        errorMessage = 'Cannot connect to server. Please check if the backend is running.';
      } else if (error.response?.status === 401) {
        errorMessage = 'Invalid email or password';
      } else if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      }
      
      return {
        success: false,
        error: errorMessage
      };
    }
  };

  const signup = async (data) => {
    try {
      // Backend expects email, username, full_name, password
      const payload = {
        email: data.email,
        username: data.email, // use email as username for simplicity
        full_name: data.name || '',
        password: data.password
      };
      await axios.post('/auth/signup', payload);
      // Auto-login after signup
      const result = await login(data.email, data.password);
      if (!result.success) {
        return { success: false, error: result.error };
      }
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || error.response?.data?.message || 'Signup failed'
      };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  // --- Google Sign-In ---
  const loadGoogleScript = () => {
    return new Promise((resolve, reject) => {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        return resolve();
      }
      const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
      if (existing) {
        existing.addEventListener('load', () => resolve());
        existing.addEventListener('error', () => reject(new Error('Failed to load Google script')));
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google script'));
      document.head.appendChild(script);
    });
  };

  const loginWithGoogle = async () => {
    try {
      const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;
      if (!clientId) {
        console.error('Missing REACT_APP_GOOGLE_CLIENT_ID');
        return { success: false, error: 'Google Client ID not configured' };
      }
      await loadGoogleScript();

      return await new Promise((resolve) => {
        try {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: async (response) => {
              try {
                const idToken = response?.credential;
                if (!idToken) {
                  return resolve({ success: false, error: 'No Google credential received' });
                }
                const res = await axios.post('/auth/google', { id_token_str: idToken });
                const { access_token } = res.data || {};
                if (!access_token) {
                  return resolve({ success: false, error: 'Failed to exchange Google token' });
                }
                setToken(access_token);
                localStorage.setItem('token', access_token);
                axios.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;
                await fetchUser();
                resolve({ success: true });
              } catch (err) {
                console.error('Google login error', err);
                resolve({ success: false, error: err?.response?.data?.detail || 'Google login failed' });
              }
            }
          });
          // Try One Tap prompt
          window.google.accounts.id.prompt();
        } catch (e) {
          console.error('Google initialize error', e);
          resolve({ success: false, error: 'Google init failed' });
        }
      });
    } catch (e) {
      console.error('Google script load error', e);
      return { success: false, error: 'Google script load failed' };
    }
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateUser,
    loginWithGoogle,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
