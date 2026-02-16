# Security Guidelines

## Environment Variables

**Never commit `.env` files to version control.** Always use `.env.example` as a template.

### Backend Secrets

- `JWT_ACCESS_SECRET`: Use a strong, random secret (64+ characters)
- `JWT_REFRESH_SECRET`: Use a different strong, random secret
- `MONGODB_URI`: Keep database credentials secure

**Generate secure secrets:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Security Best Practices

### Passwords
- Passwords are hashed with bcrypt (12 rounds)
- Minimum length: 6 characters (enforced)
- Never store plaintext passwords

### Tokens
- Access tokens: Short-lived (15 minutes default)
- Refresh tokens: Longer-lived (7 days), stored in HTTP-only cookies
- Tokens are validated on every protected request
- Refresh tokens are rotated on each refresh

### Cookies
- `httpOnly: true` - Prevents JavaScript access
- `secure: true` in production - HTTPS only
- `sameSite: 'lax'` - CSRF protection

### CORS
- Configured to allow only specified frontend origin
- Credentials enabled for cookie support

### MongoDB
- Use connection string with authentication
- Restrict IP access in MongoDB Atlas
- Use strong database passwords
- Enable MongoDB encryption at rest

## Production Checklist

- [ ] Change all default secrets
- [ ] Use HTTPS (required for secure cookies)
- [ ] Set `NODE_ENV=production`
- [ ] Use MongoDB Atlas or secure database
- [ ] Enable rate limiting (consider adding)
- [ ] Set up error monitoring
- [ ] Regular security audits
- [ ] Keep dependencies updated

## Reporting Security Issues

If you discover a security vulnerability, please email security@example.com instead of using the issue tracker.
