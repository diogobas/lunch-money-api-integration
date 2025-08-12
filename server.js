const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const LUNCH_MONEY_API_BASE = 'https://dev.lunchmoney.app/v1';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Helper function to make requests to Lunch Money API
const makeLunchMoneyRequest = async (endpoint, options = {}) => {
  const apiKey = options.apiKey || process.env.LUNCH_MONEY_API_KEY;
  
  if (!apiKey) {
    throw new Error('API key is required');
  }

  const response = await fetch(`${LUNCH_MONEY_API_BASE}${endpoint}`, {
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    method: options.method || 'GET',
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Lunch Money API error: ${response.status} - ${errorText}`);
  }

  return await response.json();
};

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Lunch Money API Backend is running' });
});

app.get('/api/user', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '');
    const user = await makeLunchMoneyRequest('/me', { apiKey });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/transactions', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '');
    const { start_date, end_date, limit = 50, offset = 0 } = req.query;
    
    let endpoint = `/transactions?limit=${limit}&offset=${offset}`;
    if (start_date) endpoint += `&start_date=${start_date}`;
    if (end_date) endpoint += `&end_date=${end_date}`;
    
    const transactions = await makeLunchMoneyRequest(endpoint, { apiKey });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/transactions', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '');
    const transactionData = req.body;
    
    const result = await makeLunchMoneyRequest('/transactions', {
      apiKey,
      method: 'POST',
      body: transactionData
    });
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '');
    const categories = await makeLunchMoneyRequest('/categories', { apiKey });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/assets', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '');
    const assets = await makeLunchMoneyRequest('/assets', { apiKey });
    res.json(assets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/budgets', async (req, res) => {
  try {
    const apiKey = req.headers.authorization?.replace('Bearer ', '');
    const { start_date, end_date } = req.query;
    
    let endpoint = '/budgets';
    if (start_date && end_date) {
      endpoint += `?start_date=${start_date}&end_date=${end_date}`;
    }
    
    const budgets = await makeLunchMoneyRequest(endpoint, { apiKey });
    res.json(budgets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});