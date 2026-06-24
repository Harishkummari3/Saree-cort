# Contributing to SareeKart

Thank you for your interest in contributing to SareeKart! Here's how you can help:

## Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/SareeKart.git
   cd SareeKart
   ```

2. **Install Dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Set Up Environment**
   - Copy `.env.local` files from examples
   - Update with your local credentials

4. **Start Development**
   ```bash
   docker-compose up -d
   ```

## Code Style Guidelines

### Frontend (React)
- Use functional components with hooks
- Follow Material-UI patterns for styling
- Use camelCase for variables and functions
- Keep components under 300 lines
- Use PropTypes or TypeScript for type safety

### Backend (Node.js)
- Use async/await instead of callbacks
- Implement proper error handling
- Follow REST API conventions
- Use middleware for cross-cutting concerns
- Keep route handlers thin, logic in services

### General
- Write meaningful commit messages
- Add comments for complex logic
- Use consistent indentation (2 spaces)
- Remove console.log before committing

## Pull Request Process

1. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Your Changes**
   - Write clean, well-documented code
   - Add/update tests as needed
   - Update documentation

3. **Test Your Changes**
   ```bash
   npm test              # Run all tests
   npm run lint          # Check code style
   ```

4. **Commit and Push**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request**
   - Use a descriptive title
   - Link related issues
   - Describe your changes
   - Include screenshots if UI changes

## Reporting Issues

- Use GitHub Issues for bug reports
- Provide clear reproduction steps
- Include error messages and logs
- Specify your environment (OS, Node version, etc.)

## Feature Requests

- Use GitHub Discussions for feature ideas
- Provide use cases and examples
- Discuss implementation approach

## Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Focus on constructive feedback

---

**Thank you for contributing to SareeKart!** 🎀
