import api from './api';
import toast from 'react-hot-toast';

export const eventService = {
  /**
   * RÉCUPÉRATION DES ÉVÉNEMENTS
   */
  // Liste de tous les événements à venir (pour la page d'accueil/exploration)
  async getAllUpcoming() {
    try {
      const response = await api.get('/events');
      return response.data;
    } catch (error) {
      console.error('Erreur getAllUpcoming:', error);
      return [];
    }
  },

  // Détails d'un événement spécifique (utilisé dans EventDetail.jsx)
  async getEventById(id) {
    try {
      const response = await api.get(`/events/${id}`);
      return response.data;
    } catch (error) {
      toast.error("Impossible de charger les détails de l'événement");
      throw error;
    }
  },

  // Données du Dashboard (Événements organisés + Participations)
  async getDashboard() {
    try {
      const response = await api.get('/events/dashboard/my-events');
      return response.data;
    } catch (error) {
      console.error('Erreur Dashboard:', error);
      throw error;
    }
  },

  /**
   * GESTION DE L'ÉVÉNEMENT (ORGANISATEUR)
   */
  // Création d'un nouvel événement (POST /api/events)
  async createEvent(eventData) {
    try {
      const response = await api.post('/events', eventData);
      toast.success('Événement créé avec succès !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.error || 'Erreur lors de la création';
      toast.error(message);
      throw error;
    }
  },

  // Confirmation finale de l'événement (POST /api/events/:id/confirm)
  async confirmEvent(eventId) {
    try {
      const response = await api.post(`/events/${eventId}/confirm`);
      toast.success('Événement confirmé !');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erreur lors de la confirmation');
      throw error;
    }
  },

  /**
   * GESTION DES PARTICIPATIONS (INVITÉS)
   */
  // S'inscrire à un événement
  async participate(eventId) {
    try {
      const response = await api.post(`/events/${eventId}/participate`);
      toast.success('Vous participez maintenant à cet événement !');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erreur lors de la participation');
      throw error;
    }
  },

  // Annuler sa participation
  async cancelParticipation(eventId) {
    try {
      const response = await api.delete(`/events/${eventId}/participate`);
      toast.success('Participation annulée');
      return response.data;
    } catch (error) {
      toast.error("Erreur lors de l'annulation");
      throw error;
    }
  },

  /**
   * GESTION DES JEUX ET VOTES
   */
  // Proposer un jeu pour un événement (POST /api/games/:eventId)
  async proposeGame(eventId, gameName) {
    try {
      const response = await api.post(`/games/${eventId}`, { name: gameName });
      toast.success('Jeu proposé avec succès !');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erreur lors de la proposition');
      throw error;
    }
  },

  // Voter pour une proposition de jeu (POST /api/votes/:gameId)
  async voteForGame(gameId) {
    try {
      const response = await api.post(`/votes/${gameId}`);
      toast.success('Vote ajouté !');
      return response.data;
    } catch (error) {
      // C'est ici que l'erreur "Vous avez déjà voté" sera affichée proprement
      toast.error(error.response?.data?.error || 'Erreur lors du vote');
      throw error;
    }
  },

  // Retirer son vote (DELETE /api/votes/:gameId)
  async removeVote(gameId) {
    try {
      const response = await api.delete(`/votes/${gameId}`);
      toast.success('Vote retiré');
      return response.data;
    } catch (error) {
      toast.error('Erreur lors du retrait du vote');
      throw error;
    }
  }
};
