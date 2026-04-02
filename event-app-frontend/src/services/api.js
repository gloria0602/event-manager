import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
// Dans services/api.js
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si l'erreur est 401 et qu'on n'est pas déjà sur la page de login
    if (error.response?.status === 401 && !window.location.pathname.includes('/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // On redirige seulement si nécessaire
      window.location.href = '/login';
      toast.error('Session expirée ou accès refusé');
    }
    return Promise.reject(error);
  }
);



export default api;
