const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Inscription
router.post('/register',
    [
        body('email').isEmail().normalizeEmail(),
        body('password').isLength({ min: 6 }),
        body('name').notEmpty().trim()
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const existingUser = await User.findByEmail(req.body.email);
            if (existingUser) {
                return res.status(400).json({ error: 'Email déjà utilisé' });
            }

            const user = await User.create(req.body);
            const token = jwt.sign(
                { userId: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRATION }
            );

            res.status(201).json({
                message: 'Utilisateur créé avec succès',
                user,
                token
            });
        } catch (error) {
            console.error('Register error:', error);
            res.status(500).json({ error: 'Erreur lors de l\'inscription' });
        }
    }
);

// Connexion
router.post('/login',
    [
        body('email').isEmail().normalizeEmail(),
        body('password').notEmpty()
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        try {
            const user = await User.findByEmail(req.body.email);
            if (!user) {
                return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
            }

            const validPassword = await User.verifyPassword(req.body.password, user.password);
            if (!validPassword) {
                return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
            }

            const token = jwt.sign(
                { userId: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRATION }
            );

            const { password, ...userWithoutPassword } = user;
            res.json({
                message: 'Connexion réussie',
                user: userWithoutPassword,
                token
            });
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ error: 'Erreur lors de la connexion' });
        }
    }
);

module.exports = router;
