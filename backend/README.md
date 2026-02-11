# Monday.com BI Agent - Backend

Backend API for the Monday.com Business Intelligence Agent.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
- Copy `.env.example` to `.env`
- Add your API keys

3. Run the server:
```bash
npm run dev
```

## API Endpoints

- `GET /health` - Health check
- `POST /api/query` - Submit a business intelligence query
- `POST /api/clarify` - Get clarification suggestions for ambiguous queries
- `GET /api/data-quality` - Get data quality report

## Deployment

### Deploy on Render

1. Create new Web Service on Render
2. Connect your GitHub repo
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard
6. Deploy!

### Deploy on Railway

1. Create new project on Railway
2. Connect GitHub repo
3. Add environment variables
4. Railway auto-detects and deploys
