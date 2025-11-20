const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

exports.chatWithAI = async (req, res) => {
    try {
        const { message } = req.body;

        // Mock response if no API key
        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
            return res.json({ reply: "I am a mock AI assistant. Please configure your OpenAI API key to talk to me for real! I can help you with farming tips, crop prices, and more." });
        }

        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: "You are a helpful agricultural assistant for Indian farmers. You help with crop advice, market prices, and weather." },
                { role: "user", content: message }
            ],
            model: "gpt-3.5-turbo",
        });

        res.json({ reply: completion.choices[0].message.content });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.detectDisease = async (req, res) => {
    // This is a mock implementation. In a real app, you would send the image to a Python flask server running TensorFlow or use an external API.
    try {
        // const { image } = req.body; 
        // Analyze image...

        // Mock Result
        const mockResult = {
            disease: "Late Blight",
            confidence: 0.95,
            treatment: "Apply fungicides like Mancozeb or Chlorothalonil. Ensure proper drainage and spacing."
        };

        res.json(mockResult);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
