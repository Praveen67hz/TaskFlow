const express = require('express');
const axios = require('axios');
const router = express.Router();

// Get random quote from DummyJSON API
router.get('/random', async (req, res) => {
  try {
    const response = await axios.get('https://dummyjson.com/quotes/random');
    
    res.json({
      content: response.data.quote || 'No quote available',
      author: response.data.author || 'Unknown'
    });
  } catch (error) {
    console.error('Quote API error:', error.message);
    // Return 200 with fallback instead of 500
    res.status(200).json({
      content: 'The only way to do great work is to love what you do.',
      author: 'Steve Jobs'
    });
  }
});

module.exports = router;