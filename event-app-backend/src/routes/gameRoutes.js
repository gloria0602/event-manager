const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const GameProposal = require('../models/GameProposal');
const Event = require('../models/Event');

// Proposer un jeu
router.post('/:eventId', authenticateToken, [
    body('name').notEmpty().trim()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const event = await Event.findById(req.params.eventId);
        if (!event) {
            return res.status(404).json({ error: 'Événement non trouvé' });
        }
        
        if (event.status === 'CONFIRMED') {
            return res.status(400).json({ error: 'Impossible de proposer un jeu pour un événement confirmé' });
        }
        
        const game = await GameProposal.create(req.body.name, req.user.id, req.params.eventId);
        res.status(201).json(game);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la proposition du jeu' });
    }
});

// Liste des jeux d'un événement
router.get('/:eventId', authenticateToken, async (req, res) => {
    try {
        const games = await GameProposal.getByEventId(req.params.eventId);
        res.json(games);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la récupération des jeux' });
    }
});

module.exports = router;
