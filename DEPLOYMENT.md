# Deployment Guide

This guide covers deploying the authentication system to various platforms.

## Prerequisites

- MongoDB database (local or MongoDB Atlas)
- Node.js 18+ installed
- Git repository set up

## Environment Variables

### Backend

Create `backend/.env` with:

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/auth_db
JWT_ACCESS_SECRET=generate-strong-random-secret-here
JWT_REFRESH_SECRET=generate-another-strong-random-secret-here
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

**Generate secrets:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Frontend

Create `frontend/.env` with:

```env
VITE_API_URL=https://your-backend-api.com
```

## Platform-Specific Guides

### Backend Deployment

#### Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your_uri
   heroku config:set JWT_ACCESS_SECRET=your_secret
   heroku config:set JWT_REFRESH_SECRET=your_secret
   heroku config:set FRONTEND_URL=https://your-frontend.com
   heroku config:set NODE_ENV=production
   ```
5. Deploy:
   ```bash
   git subtree push --prefix backend heroku main
   ```

#### Railway

1. Connect GitHub repository
2. Set root directory to `backend`
3. Add environment variables in dashboard
4. Deploy automatically on push

#### Render

1. Create new Web Service
2. Connect GitHub repository
3. Set:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add environment variables
5. Deploy

#### Vercel (Serverless)

1. Install Vercel CLI: `npm i -g vercel`
2. In `backend/` directory: `vercel`
3. Set environment variables in Vercel dashboard
4. Update `vercel.json` if needed for routing

### Frontend Deployment

#### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. In `frontend/` directory:
   ```bash
   vercel --prod
   ```
3. Set `VITE_API_URL` in Vercel dashboard environment variables
4. Redeploy after setting env vars

#### Netlify

1. Connect GitHub repository
2. Set:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
3. Add environment variable `VITE_API_URL`
4. Deploy

#### GitHub Pages

1. Update `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/repository-name/',
     // ... rest of config
   })
   ```
2. Set `VITE_API_URL` in GitHub Actions secrets
3. Use GitHub Actions workflow to build and deploy

## Post-Deployment Checklist

- [ ] Backend accessible and responding
- [ ] Frontend can reach backend API
- [ ] CORS configured correctly
- [ ] HTTPS enabled (required for secure cookies)
- [ ] Environment variables set correctly
- [ ] MongoDB connection working
- [ ] Test signup/login flow
- [ ] Test token refresh
- [ ] Test protected routes
- [ ] Check browser console for errors
- [ ] Verify cookies are set correctly

## Troubleshooting

### CORS Errors
- Ensure `FRONTEND_URL` matches your frontend domain exactly
- Check protocol (http vs https)
- Verify credentials are included in requests

### Cookie Issues
- Ensure HTTPS in production (required for secure cookies)
- Check `sameSite` and `secure` cookie settings
- Verify domain settings match

### API Connection
- Verify `VITE_API_URL` is set correctly
- Check network tab for failed requests
- Ensure backend is accessible from frontend domain

### MongoDB Connection
- Verify connection string format
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions
