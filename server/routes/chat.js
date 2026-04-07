const express = require('express');
const router = express.Router();

router.post('/', async (req, res) => {
    const { message } = req.body;
    
    // Check if API key is present
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (apiKey) {
        // Implement Gemini integration if key is provided (Optional stretch goal here)
        // For now, we will mock if key is invalid, or you can use the google generative ai sdk
        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const prompt = `You are a helpful expert on Indian government financial schemes, subsidiaries, and loans. Reply concisely to the user. User says: ${message}`;
            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            return res.json({ reply: text });
        } catch (err) {
            console.error('Gemini API Error:', err);
            return res.status(500).json({ reply: 'Sorry, I am facing technical difficulties right now. Please try again later.' });
        }
    } else {
        // Fallback mock response for testing UI without API key
        setTimeout(() => {
            let reply = "Hello! I am ArthaAI. I can help answer questions about schemes.";
            const msgLow = message.toLowerCase();
            
            if (msgLow.includes('scheme') || msgLow.includes('best')) {
                reply = "Based on typical queries, PM SVANidhi or Mudra Loans are very popular for small businesses. Have you filled in your profile so I can provide personal recommendations?";
            } else if (msgLow.includes('document')) {
                reply = "Most schemes require an Aadhar Card, PAN Card, and Bank Statement. Some may also need an Income Certificate.";
            } else if (msgLow.includes('hello') || msgLow.includes('hi')) {
                reply = "Namaste! How can I assist you with financial opportunities today? You can ask me about loans or government schemes.";
            }
            
            res.json({ reply });
        }, 1000);
    }
});

module.exports = router;
