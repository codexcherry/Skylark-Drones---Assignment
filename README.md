# Monday.com Business Intelligence Agent

An AI-powered conversational agent that answers business intelligence queries by integrating with Monday.com boards.

## 🎯 Features

- Natural language query understanding
- Real-time data fetching from Monday.com
- Handles messy, real-world data gracefully
- Cross-board analysis (Deals + Work Orders)
- Data quality reporting
- Clean, conversational UI

## 🏗️ Architecture

```
Frontend (React + Vite)
    ↓
Backend API (Node.js + Express)
    ↓
├── Monday.com API (GraphQL)
└── Gemini AI (Query Understanding)
```

## 📁 Project Structure

```
├── backend/
│   ├── services/
│   │   ├── mondayService.js      # Monday.com API integration
│   │   ├── aiService.js           # Gemini AI integration
│   │   └── dataCleaningService.js # Data normalization
│   ├── server.js                  # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Main chat interface
│   │   ├── App.css                # Styling
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Monday.com account with API key
- Gemini API key

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:5173`

## 🌐 Deployment

### Backend (Render/Railway)

1. Push code to GitHub
2. Create new Web Service
3. Connect repository
4. Add environment variables
5. Deploy

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Import project
3. Set `VITE_API_URL` to your backend URL
4. Deploy

## 📊 Sample Queries

- "How's our pipeline looking for energy sector this quarter?"
- "What's our total revenue from closed deals?"
- "Show me work orders by status"
- "Which sector has the highest deal value?"
- "What's the average deal size?"

## 🔧 Tech Stack

- **Frontend**: React, Vite, Axios
- **Backend**: Node.js, Express
- **AI**: Google Gemini
- **Data Source**: Monday.com API (GraphQL)

## 📝 Environment Variables

### Backend
```
MONDAY_API_KEY=your_monday_api_key
GEMINI_API_KEY=your_gemini_api_key
PORT=3001
DEALS_BOARD_ID=5026563368
WORK_ORDERS_BOARD_ID=5026563437
```

### Frontend
```
VITE_API_URL=http://localhost:3001
```

## 🎓 Key Design Decisions

See `DECISION_LOG.md` for detailed architecture decisions and trade-offs.

## 📄 License

MIT
