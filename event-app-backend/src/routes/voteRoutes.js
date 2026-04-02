const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/authMiddleware');
const Vote = require('../models/Vote');
const GameProposal = require('../models/GameProposal');
const Event = require('../models/Event');

// Voter pour un jeu
router.post('/:gameId', authenticateToken, async (req, res) => {
    try {
        // CORRECTION : On cherche la proposition par son propre ID, pas par l'ID de l'événement
        // Vérifiez si vous avez une méthode 'findById' ou 'getById' dans votre modèle GameProposal
        const game = await GameProposal.findById(req.params.gameId); 
        
        if (!game) {
            return res.status(404).json({ error: 'Jeu non trouvé' });
        }
        
        const event = await Event.findById(game.event_id);
        if (!event) {
            return res.status(404).json({ error: 'Événement lié non trouvé' });
        }

        if (event.status === 'CONFIRMED') {
            return res.status(400).json({ error: 'Impossible de voter pour un événement confirmé' });
        }
        
        const hasVoted = await Vote.hasUserVoted(req.user.id, req.params.gameId);
        if (hasVoted) {
            return res.status(400).json({ error: 'Vous avez déjà voté pour ce jeu' });
        }
        
        await Vote.addVote(req.user.id, req.params.gameId);
        res.json({ message: 'Vote ajouté avec succès' });
    } catch (error) {
        // Très important : cela affichera l'erreur réelle dans votre console serveur
        console.error("Détail de l'erreur SQL :", error); 
        res.status(500).json({ error: 'Erreur lors du vote' });
    }
});

// Retirer son vote
router.delete('/:gameId', authenticateToken, async (req, res) => {
    try {
        const hasVoted = await Vote.hasUserVoted(req.user.id, req.params.gameId);
        if (!hasVoted) {
            return res.status(400).json({ error: 'Vous n\'avez pas voté pour ce jeu' });
        }
        
        await Vote.removeVote(req.user.id, req.params.gameId);
        res.json({ message: 'Vote retiré avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors du retrait du vote' });
    }
});

module.exports = router;
