import api from './api';
import toast from 'react-hot-toast';

export const authService = {
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      // Ton backend renvoie { token, user: { id, email, name, ... } }
      if (response.data.token) {
        this.setSession(response.data.token, response.data.user);
      }
      toast.success('Inscription réussie ! Bienvenue !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.error || 'Erreur lors de l\'inscription';
      toast.error(message);
      throw error;
    }
  },

  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials);
      if (response.data.token) {
        this.setSession(response.data.token, response.data.user);
      }
      toast.success('Connexion réussie !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.error || 'Erreur lors de la connexion';
      toast.error(message);
      throw error;
    }
  },

  // Centralisation du stockage pour éviter les répétitions
  setSession(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Déconnexion réussie');
    // On utilise replace pour éviter que l'utilisateur ne puisse revenir en arrière avec le bouton "Précédent"
    window.location.replace('/login');
  },

  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      return null;
    }
  },

  isAuthenticated() {
    const token = localStorage.getItem('token');
    if (!token) return false;

    // PROTECTION SUPPLÉMENTAIRE : Vérification de l'expiration du JWT (15min)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isExpired = payload.exp * 1000 < Date.now();
      if (isExpired) {
        // Si le token est expiré, on nettoie tout en silence
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  },

  getToken() {
    return localStorage.getItem('token');
  }
};
