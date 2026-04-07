const express = require('express');
const db = require('../db');

const router = express.Router();

// Get all schemes
router.get('/', (req, res) => {
    db.all('SELECT * FROM schemes', [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json(rows);
    });
});

// Recommend schemes based on basic rules
router.post('/recommend', (req, res) => {
    const { income, location, business_type } = req.body;
    
    db.all('SELECT * FROM schemes', [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        
        let recommended = rows.filter(scheme => {
            try {
                let rules = JSON.parse(scheme.eligibility_rules);
                let isEligible = true;

                if (rules.income_max && income > rules.income_max) {
                    isEligible = false;
                }
                if (rules.location && location && rules.location.toLowerCase() !== location.toLowerCase()) {
                    isEligible = false;
                }
                if (rules.business_type && business_type && rules.business_type.toLowerCase() !== business_type.toLowerCase() && business_type.toLowerCase() !== 'any') {
                    isEligible = false;
                }

                return isEligible;
            } catch (e) {
                return false; // Safely ignore parsing issues
            }
        });

        res.json(recommended);
    });
});

module.exports = router;
