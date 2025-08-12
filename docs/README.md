# Lunch Money API Integration

A full-stack Express.js and React application for integrating with the Lunch Money API.

## 🚀 Features

- Express.js backend with CORS handling
- React frontend dashboard
- Complete Lunch Money API integration
- Secure API key management
- Real-time financial data display
- Transaction creation and management

## 📁 Project Structure

```
lunch-money-api-integration/
├── README.md
├── package.json
├── .env.example
├── .gitignore
├── server.js
├── public/
│   └── index.html
└── docs/
    └── API.md
```

## 🛠 Quick Start

### Prerequisites
- Node.js (v14+)
- Lunch Money account with API access

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lunch-money-api-integration.git
   cd lunch-money-api-integration
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env and add your Lunch Money API key
   ```

4. **Start the server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3001
   ```

## 🔧 Environment Variables

Create a `.env` file with:

```env
LUNCH_MONEY_API_KEY=your_lunch_money_api_key_here
PORT=3001
```

Get your API key from: https://my.lunchmoney.app/developers

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user` | Get user information |
| GET | `/api/transactions` | Get transactions |
| POST | `/api/transactions` | Create transactions |
| GET | `/api/categories` | Get categories |
| GET | `/api/assets` | Get assets/accounts |
| GET | `/api/budgets` | Get budgets |

## 🚀 Deployment

### Heroku
```bash
heroku create your-app-name
heroku config:set LUNCH_MONEY_API_KEY=your_key_here
git push heroku main
```

### Railway
```bash
railway login
railway new
railway add
railway deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Resources

- [Lunch Money API Documentation](https://lunchmoney.dev)
- [Lunch Money Official Website](https://lunchmoney.app)

---

**Files to create in your GitHub repository:**

## 📄 server.js
```javascript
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
```

## 📄 package.json
```json
{
  "name": "lunch-money-api-integration",
  "version": "1.0.0",
  "description": "Full-stack Lunch Money API integration with Express.js and React",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": ["lunch-money", "api", "express", "react", "finance", "budgeting"],
  "author": "Your Name",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  },
  "engines": {
    "node": ">=14.0.0"
  }
}
```

## 📄 .env.example
```env
# Lunch Money API Configuration
LUNCH_MONEY_API_KEY=your_lunch_money_api_key_here
PORT=3001

# Get your API key from: https://my.lunchmoney.app/developers
# Example format: LUNCH_MONEY_API_KEY=lm_1234567890abcdef1234567890abcdef
```

## 📄 .gitignore
```gitignore
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Directory for instrumented libs generated by jscoverage/JSCover
lib-cov

# Coverage directory used by tools like istanbul
coverage/

# nyc test coverage
.nyc_output

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# IDE files
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
logs
*.log
```

## 📄 public/index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lunch Money API Dashboard</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        // Your React component code goes here
        // Copy the updated React component from the dashboard artifact
    </script>
</body>
</html>
```

---

## 🎯 Steps to Create Your GitHub Repository:

1. **Create a new repository** on GitHub named `lunch-money-api-integration`
2. **Clone it locally**: `git clone https://github.com/yourusername/lunch-money-api-integration.git`
3. **Copy all the files** above into the appropriate locations
4. **Add and commit**:
   ```bash
   git add .
   git commit -m "Initial commit: Lunch Money API integration"
   git push origin main
   ```

Would you like me to create the complete React component code for the `public/index.html` file as well?