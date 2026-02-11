# Frontend Deployment Checklist

## ✅ Pre-Deployment Verification

### Files Status
- ✅ `.gitignore` exists (excludes node_modules, dist, .env)
- ✅ `.env.example` exists (template for others)
- ✅ `.env` will NOT be committed (in .gitignore)
- ✅ `package.json` has all dependencies
- ✅ `README.md` exists
- ✅ Source code in `src/` folder

### Clean Folder Structure
```
frontend/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env (NOT committed)
├── .env.example (committed)
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Deployment Steps

### Step 1: Push to GitHub
```bash
cd frontend
git init
git add .
git commit -m "Deploy Monday.com BI Agent frontend"
git remote add origin https://github.com/YOUR-USERNAME/monday-bi-frontend.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import `monday-bi-frontend` repository
5. Configure:
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Add Environment Variable:
   - Key: `VITE_API_URL`
   - Value: `https://sky-backend-1.onrender.com`
7. Click "Deploy"

### Step 3: Test
1. Wait for deployment (2-3 minutes)
2. Open your Vercel URL
3. Test queries:
   - "How many deals do we have?"
   - "What's our total revenue?"
   - "Show me work orders by status"

## ⚠️ Important Notes

1. **DO NOT commit .env** - It's already in .gitignore ✅
2. **Backend URL** - Use: `https://sky-backend-1.onrender.com`
3. **No trailing slash** - URL should not end with `/`
4. **Environment variable** - Must start with `VITE_` prefix

## 🐛 Common Issues

### Issue: Build fails on Vercel
**Solution**: Check package.json has all dependencies

### Issue: API calls fail
**Solution**: Verify VITE_API_URL is correct in Vercel settings

### Issue: Blank page
**Solution**: Check browser console (F12) for errors

## ✅ Success Criteria

- [ ] Code pushed to GitHub successfully
- [ ] No .env file in GitHub repository
- [ ] Vercel deployment successful
- [ ] Frontend loads without errors
- [ ] Queries return data from backend
- [ ] All example queries work

---

**Backend**: https://sky-backend-1.onrender.com ✅
**Frontend**: [Your Vercel URL]
