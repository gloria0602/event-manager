import api from './api';
import toast from 'react-hot-toast';

export const gameService = {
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

  async getGamesByEvent(eventId) {
    const response = await api.get(`/games/${eventId}`);
    return response.data;
  },

  async vote(gameId) {
    try {
      const response = await api.post(`/votes/${gameId}`);
      toast.success('Vote enregistré !');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erreur lors du vote');
      throw error;
    }
  },

  async unvote(gameId) {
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
