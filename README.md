# Authentication System

A full-stack authentication app with **React** (Vite), **Node.js + Express**, and **MongoDB**. Features signup, login, JWT access + refresh tokens, protected routes, and a profile dashboard.

## Features

- **Frontend:** React forms for signup/login, auth context, protected routes, profile dashboard
- **Backend:** REST APIs with JWT access tokens and HTTP-only refresh tokens
- **Security:** Passwords hashed with bcrypt; access token expiry with refresh flow
- **Protected routes:** Frontend redirects unauthenticated users; backend validates JWT on `/api/auth/me` and `/api/auth/profile`

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas connection string)
- Git (for version control)

## GitHub Setup

```bash
# Clone the repository
git clone https://github.com/avinashdevofficial/authentication.git
cd authentication

# Or initialize a new repository
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/avinashdevofficial/authentication.git
git push -u origin main
```

## Quick Start

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env: set MONGODB_URI, JWT_ACCESS_SECRET, JWT_REFRESH_SECRET
npm install
npm run dev
```

Server runs at `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173` and proxies `/api` to the backend.

### 3. Environment (backend `.env`)

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Secret for access tokens |
| `JWT_REFRESH_SECRET` | Secret for refresh tokens |
| `ACCESS_TOKEN_EXPIRY` | e.g. `15m` |
| `REFRESH_TOKEN_EXPIRY` | e.g. `7d` |
| `FRONTEND_URL` | Optional; CORS origin (default `http://localhost:5173`) |

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Register (body: `email`, `password`, `name`) |
| POST | `/api/auth/login` | No | Login (body: `email`, `password`) |
| POST | `/api/auth/refresh` | Refresh cookie | Issue new access + refresh tokens |
| POST | `/api/auth/logout` | Refresh cookie | Invalidate refresh token, clear cookie |
| GET | `/api/auth/me` | Access token | Current user |
| PATCH | `/api/auth/profile` | Access token | Update profile (body: `name`) |

- **Access token:** Send in `Authorization: Bearer <token>`.
- **Refresh token:** Stored in HTTP-only cookie; sent automatically with `credentials: 'include'`.

## User Schema (MongoDB)

- `email` (unique, required)
- `password` (hashed with bcrypt, required, min 6 chars)
- `name` (required)
- `refreshToken` (current refresh token, optional)
- `timestamps: true`

## Evaluation Checklist

- [x] Frontend and backend integrated (Vite proxy + CORS with credentials)
- [x] JWT + refresh tokens (access in memory/localStorage, refresh in HTTP-only cookie; refresh before expiry)
- [x] Passwords hashed with bcrypt
- [x] Protected routes (frontend `ProtectedRoute`, backend `authenticateAccess` middleware)
- [x] Profile dashboard with update name

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Environment Variables

Before deploying, ensure you set these environment variables in your hosting platform:

**Backend (.env):**
- `MONGODB_URI` - Your MongoDB connection string (use MongoDB Atlas for cloud)
- `JWT_ACCESS_SECRET` - Strong random secret for access tokens
- `JWT_REFRESH_SECRET` - Strong random secret for refresh tokens
- `PORT` - Server port (default: 5000)
- `FRONTEND_URL` - Your frontend URL for CORS (e.g., `https://yourdomain.com`)

### Deployment Options

#### Backend (Node.js/Express)

**Heroku:**
```bash
cd backend
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_ACCESS_SECRET=your_secret
heroku config:set JWT_REFRESH_SECRET=your_secret
heroku config:set FRONTEND_URL=https://your-frontend-url.com
git subtree push --prefix backend heroku main
```

**Railway/Render/Vercel:**
- Connect your GitHub repository
- Set environment variables in dashboard
- Point root directory to `backend/`
- Set start command: `npm start`

#### Frontend (React/Vite)

**Vercel:**
```bash
cd frontend
vercel --prod
```

**Netlify:**
```bash
cd frontend
npm run build
# Deploy dist/ folder via Netlify dashboard or CLI
```

**GitHub Pages:**
- Update `vite.config.js` with `base: '/repository-name/'`
- Set `VITE_API_URL` environment variable to your backend URL
- Build and deploy `dist/` folder

**Important:** 
- Set `VITE_API_URL` environment variable to your backend API URL in production (e.g., `https://api.yourdomain.com`)
- The frontend uses `/api` proxy in development, but needs full URL in production

### Production Checklist

- [ ] Set strong, unique JWT secrets
- [ ] Use MongoDB Atlas or secure database
- [ ] Enable HTTPS
- [ ] Set `NODE_ENV=production`
- [ ] Update CORS `FRONTEND_URL` to production domain
- [ ] Configure refresh token cookie `secure: true` in production
- [ ] Set up error monitoring (e.g., Sentry)
- [ ] Use environment variables, never commit secrets

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Documentation

- [Deployment Guide](DEPLOYMENT.md) - Detailed deployment instructions
- [Security Guidelines](SECURITY.md) - Security best practices
- [Contributing](CONTRIBUTING.md) - How to contribute

## Author

**Avinash Kumar**

- GitHub: [@avinashdevofficial](https://github.com/avinashdevofficial)
- Profile: Crafting full-stack apps, Android apps & AI-driven projects

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## References

- [React](https://react.dev/)
- [Express](https://expressjs.com/)
- [JWT](https://jwt.io/)
- [bcrypt](https://www.npmjs.com/package/bcrypt)
