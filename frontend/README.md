# Monday.com BI Agent - Frontend

React frontend for the Monday.com Business Intelligence Agent.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
VITE_API_URL=http://localhost:3001
```

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Deployment

### Deploy on Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variable:
   - `VITE_API_URL` = your backend URL (e.g., https://your-backend.onrender.com)
4. Deploy!

### Deploy on Netlify

1. Push code to GitHub
2. Import project in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variable: `VITE_API_URL`
6. Deploy!
