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