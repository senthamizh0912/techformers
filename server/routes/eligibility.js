const express = require('express');
const db = require('../db');

const router = express.Router();

// Check specific eligibility for a scheme
router.post('/', (req, res) => {
    const { profile, schemeId } = req.body;
    
    db.get('SELECT * FROM schemes WHERE id = ?', [schemeId], (err, scheme) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (!scheme) return res.status(404).json({ error: 'Scheme not found' });
        
        try {
            let rules = JSON.parse(scheme.eligibility_rules);
            let isEligible = true;
            let reason = 'You meet all basic requirements.';

            if (rules.income_max && profile.income > rules.income_max) {
                isEligible = false;
                reason = `Income exceeds maximum limit of ₹${rules.income_max}.`;
            } else if (rules.location && profile.location && rules.location.toLowerCase() !== profile.location.toLowerCase()) {
                isEligible = false;
                reason = `Requires ${rules.location} location.`;
            } else if (rules.business_type && profile.business_type && rules.business_type.toLowerCase() !== profile.business_type.toLowerCase() && profile.business_type.toLowerCase() !== 'any') {
                isEligible = false;
                reason = `Requires business type to be ${rules.business_type}.`;
            }

            res.json({ isEligible, reason, scheme });
        } catch (e) {
            res.status(500).json({ error: 'Error checking eligibility' });
        }
    });
});

module.exports = router;
