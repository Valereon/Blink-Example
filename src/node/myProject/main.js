const express = require('express');
const axios = require('axios');

// Create Express app
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());
app.use(express.static('public'));

// Serve HTML page
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Simple Node.js App</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; }
                .container { max-width: 600px; margin: 0 auto; }
                button { padding: 10px 20px; margin: 10px; background: #007bff; color: white; border: none; cursor: pointer; }
                .result { margin: 20px 0; padding: 10px; background: #f8f9fa; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Simple Node.js App</h1>
                <button onclick="getJoke()">Get Random Joke</button>
                <button onclick="getQuote()">Get Inspirational Quote</button>
                <div id="result" class="result"></div>
            </div>
            
            <script>
                async function getJoke() {
                    const response = await fetch('/api/joke');
                    const data = await response.json();
                    document.getElementById('result').innerHTML = '<h3>Joke:</h3><p>' + data.joke + '</p>';
                }
                
                async function getQuote() {
                    const response = await fetch('/api/quote');
                    const data = await response.json();
                    document.getElementById('result').innerHTML = '<h3>Quote:</h3><p>"' + data.quote + '" - ' + data.author + '</p>';
                }
            </script>
        </body>
        </html>
    `);
});

// API endpoint to get a random joke
app.get('/api/joke', async (req, res) => {
    try {
        const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
        const joke = `${response.data.setup} ${response.data.punchline}`;
        res.json({ joke });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch joke' });
    }
});

// API endpoint to get an inspirational quote
app.get('/api/quote', async (req, res) => {
    try {
        const response = await axios.get('https://api.quotable.io/random');
        res.json({ 
            quote: response.data.content, 
            author: response.data.author 
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch quote' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});