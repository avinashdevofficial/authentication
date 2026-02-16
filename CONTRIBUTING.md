# Contributing Guidelines

Thank you for considering contributing to this project!

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/authentication.git`
3. Create a branch: `git checkout -b feature/your-feature-name`

## Development Setup

### Backend
```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Code Style

- Use consistent formatting (consider using Prettier)
- Follow existing code patterns
- Add comments for complex logic
- Keep functions focused and small

## Commit Messages

- Use clear, descriptive commit messages
- Format: `type: description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## Pull Request Process

1. Ensure your code follows the project style
2. Update README.md if needed
3. Test your changes locally
4. Create a descriptive PR with:
   - What changed
   - Why it changed
   - How to test

## Questions?

Open an issue for discussion before making major changes.
