import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true
}));
app.use(express.json());

// In-memory database (se reinicia con cada deploy)
let quotes = [
  {
    id: 1,
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    likes: 42,
    category: "Inspiration",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
    likes: 28,
    category: "Life",
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    likes: 35,
    category: "Motivation",
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
    likes: 19,
    category: "Inspiration",
    createdAt: new Date().toISOString()
  }
];

let nextId = 5;

// Routes

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    frontendUrl: FRONTEND_URL
  });
});

// GET all quotes
app.get('/api/quotes', (req, res) => {
  const { category, sortBy } = req.query;

  let filtered = [...quotes];

  // Filter by category
  if (category) {
    filtered = filtered.filter(q => q.category.toLowerCase() === category.toLowerCase());
  }

  // Sort
  if (sortBy === 'likes') {
    filtered.sort((a, b) => b.likes - a.likes);
  } else if (sortBy === 'recent') {
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  res.json({
    success: true,
    count: filtered.length,
    data: filtered
  });
});

// GET single quote
app.get('/api/quotes/:id', (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));

  if (!quote) {
    return res.status(404).json({
      success: false,
      error: 'Quote not found'
    });
  }

  res.json({
    success: true,
    data: quote
  });
});

// POST new quote
app.post('/api/quotes', (req, res) => {
  const { text, author, category } = req.body;

  if (!text || !author) {
    return res.status(400).json({
      success: false,
      error: 'Text and author are required'
    });
  }

  const newQuote = {
    id: nextId++,
    text,
    author,
    category: category || 'General',
    likes: 0,
    createdAt: new Date().toISOString()
  };

  quotes.push(newQuote);

  res.status(201).json({
    success: true,
    data: newQuote,
    message: 'Quote created successfully'
  });
});

// PUT (like) a quote
app.put('/api/quotes/:id/like', (req, res) => {
  const quote = quotes.find(q => q.id === parseInt(req.params.id));

  if (!quote) {
    return res.status(404).json({
      success: false,
      error: 'Quote not found'
    });
  }

  quote.likes++;

  res.json({
    success: true,
    data: quote,
    message: 'Quote liked!'
  });
});

// DELETE quote
app.delete('/api/quotes/:id', (req, res) => {
  const index = quotes.findIndex(q => q.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: 'Quote not found'
    });
  }

  const deleted = quotes.splice(index, 1)[0];

  res.json({
    success: true,
    data: deleted,
    message: 'Quote deleted successfully'
  });
});

// GET stats
app.get('/api/stats', (req, res) => {
  const totalQuotes = quotes.length;
  const totalLikes = quotes.reduce((sum, q) => sum + q.likes, 0);
  const categories = [...new Set(quotes.map(q => q.category))];
  const mostLiked = quotes.reduce((max, q) => q.likes > max.likes ? q : max, quotes[0]);

  res.json({
    success: true,
    data: {
      totalQuotes,
      totalLikes,
      categories,
      mostLiked
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Quote Vault API running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS enabled for: ${FRONTEND_URL}`);
  console.log(`💾 In-memory database with ${quotes.length} quotes`);
});
