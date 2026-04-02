const express = require('express');
const router = express.Router();
const { body, param, validationResult } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const Event = require('../models/Event');
const EventMember = require('../models/EventMember');
const GameProposal = require('../models/GameProposal');
const Vote = require('../models/Vote');

// Liste des événements à venir
router.get('/', authenticateToken, async (req, res) => {
    try {
        const events = await Event.findAllUpcoming();
        res.json(events);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la récupération des événements' });
    }
});

// Détail d'un événement
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ error: 'Événement non trouvé' });
        }
        
        const participants = await EventMember.getEventMembers(req.params.id);
        const games = await GameProposal.getByEventId(req.params.id);
        const isParticipating = await EventMember.isUserParticipating(req.user.id, req.params.id);
        const participantCount = await EventMember.getParticipantCount(req.params.id);
        
        res.json({
            ...event,
            participants,
            games,
            isParticipating,
            participantCount,
            isHost: event.host_id === req.user.id
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la récupération de l\'événement' });
    }
});

// Créer un événement
router.post('/', authenticateToken, [
    body('title').notEmpty().trim(),
    body('date').isISO8601(),
    body('max_Participants').optional().isInt({ min: 1 })
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const eventData = {
            ...req.body,
            hostId: req.user.id
        };
        const event = await Event.create(eventData);
        res.status(201).json(event);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la création de l\'événement' });
    }
});

// Participer à un événement
router.post('/:id/participate', authenticateToken, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ error: 'Événement non trouvé' });
        }
        
        const participantCount = await EventMember.getParticipantCount(req.params.id);
        if (event.max_participants && participantCount >= event.max_participants) {
            return res.status(400).json({ error: 'Limite de participants atteinte' });
        }
        
        const isParticipating = await EventMember.isUserParticipating(req.user.id, req.params.id);
        if (isParticipating) {
            return res.status(400).json({ error: 'Vous participez déjà à cet événement' });
        }
        
        await EventMember.addMember(req.user.id, req.params.id);
        res.json({ message: 'Participation ajoutée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de l\'ajout de la participation' });
    }
});

// Se désister d'un événement
router.delete('/:id/participate', authenticateToken, async (req, res) => {
    try {
        await EventMember.removeMember(req.user.id, req.params.id);
        res.json({ message: 'Participation retirée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors du retrait de la participation' });
    }
});

// Confirmer un événement (organisateur seulement)
router.post('/:id/confirm', authenticateToken, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ error: 'Événement non trouvé' });
        }
        
        if (event.host_id !== req.user.id) {
            return res.status(403).json({ error: 'Seul l\'organisateur peut confirmer l\'événement' });
        }
        
        const winner = await GameProposal.getWinner(req.params.id);
        if (!winner) {
            return res.status(400).json({ error: 'Aucun jeu proposé pour cet événement' });
        }
        
        await Event.updateStatus(req.params.id, 'CONFIRMED', winner.id);
        res.json({ message: 'Événement confirmé', winningGame: winner });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la confirmation de l\'événement' });
    }
});

// Tableau de bord
router.get('/dashboard/my-events', authenticateToken, async (req, res) => {
    try {
        const hostedEvents = await Event.getHostedEvents(req.user.id);
        const participatingEvents = await EventMember.getUserParticipatingEvents(req.user.id);
        
        res.json({
            hosted: hostedEvents,
            participating: participatingEvents
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erreur lors de la récupération du tableau de bord' });
    }
});

module.exports = router;
