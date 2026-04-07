const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        db.serialize(() => {
            // Create Users table
            db.run(`CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )`);

            // Create Profiles table
            db.run(`CREATE TABLE IF NOT EXISTS profiles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                income INTEGER,
                location TEXT,
                occupation TEXT,
                business_type TEXT,
                FOREIGN KEY(user_id) REFERENCES users(id)
            )`);

            // Create Schemes table
            db.run(`CREATE TABLE IF NOT EXISTS schemes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT NOT NULL,
                eligibility_rules TEXT NOT NULL,
                documents_required TEXT NOT NULL
            )`, (err) => {
                if (!err) {
                    // Seed initial data if the table is empty
                    db.get(`SELECT COUNT(*) as count FROM schemes`, (err, row) => {
                        if (row && row.count === 0) {
                            console.log('Seeding initial schemes data...');
                            const insertScheme = db.prepare(`INSERT INTO schemes (name, description, eligibility_rules, documents_required) VALUES (?, ?, ?, ?)`);
                            insertScheme.run(
                                'PM SVANidhi',
                                'A special micro-credit facility scheme for providing affordable loan to street vendors.',
                                '{"business_type": "Street Vendor", "income_max": 200000}',
                                'Aadhar Card, Voter ID, Local Body Recommendation'
                            );
                            insertScheme.run(
                                'Pradhan Mantri Mudra Yojana (PMMY)',
                                'A scheme to provide loans up to 10 lakh to non-corporate, non-farm small/micro enterprises.',
                                '{"business_type": "Small Business", "income_max": 500000}',
                                'Aadhar Card, PAN Card, Business Proof, Bank Statement'
                            );
                            insertScheme.run(
                                'Ayushman Bharat Yojana',
                                'A national public health insurance fund of the Government of India that aims to provide free access to health insurance coverage for low income earners.',
                                '{"income_max": 250000}',
                                'Aadhar Card, Ration Card, Income Certificate'
                            );
                            insertScheme.run(
                                'MGNREGA',
                                'Mahatma Gandhi National Rural Employment Guarantee Act provides at least 100 days of guaranteed wage employment in a financial year to every rural household.',
                                '{"location": "Rural"}',
                                'Aadhar Card, Bank Account, Job Card'
                            );
                            insertScheme.finalize();
                        }
                    });
                }
            });
        });
    }
});

module.exports = db;
