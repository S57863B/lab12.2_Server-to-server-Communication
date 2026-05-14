const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// GET /api/fun-fact — fetches a random fun fact from the Useless Facts API
app.get('/api/fun-fact', async (req, res) => {
  try {
    const response = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random');
    const { text } = response.data;
    res.json({ fact: text });
  } catch (error) {
    console.error('Error fetching fun fact:', error.message);
    res.status(500).json({ error: 'Could not fetch fun fact' });
  }
});

app.listen(PORT, () => {
  console.log(`The Daily Grind server is running on http://localhost:${PORT}`);
});