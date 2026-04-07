const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey_for_arthaai_123';

// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Get User Profile
router.get('/', authenticateToken, (req, res) => {
    db.get('SELECT * FROM profiles WHERE user_id = ?', [req.user.id], (err, profile) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    });
});

// Create/Update Profile
router.post('/', authenticateToken, (req, res) => {
    const { income, location, occupation, business_type } = req.body;
    
    db.get('SELECT * FROM profiles WHERE user_id = ?', [req.user.id], (err, profile) => {
        if (err) return res.status(500).json({ error: 'Database error' });

        if (profile) {
            const updateStmt = db.prepare('UPDATE profiles SET income = ?, location = ?, occupation = ?, business_type = ? WHERE user_id = ?');
            updateStmt.run(income, location, occupation, business_type, req.user.id, (err) => {
                if (err) return res.status(500).json({ error: 'Failed to update profile' });
                res.json({ message: 'Profile updated successfully' });
            });
            updateStmt.finalize();
        } else {
            const insertStmt = db.prepare('INSERT INTO profiles (user_id, income, location, occupation, business_type) VALUES (?, ?, ?, ?, ?)');
            insertStmt.run(req.user.id, income, location, occupation, business_type, function (err) {
                if (err) return res.status(500).json({ error: 'Failed to create profile' });
                res.status(201).json({ message: 'Profile created successfully' });
            });
            insertStmt.finalize();
        }
    });
});

module.exports = router;
