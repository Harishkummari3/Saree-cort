# Local Setup Guide

## Prerequisites

Before starting, ensure you have the following installed:

- Node.js 18+ ([Download](https://nodejs.org/))
- npm or yarn package manager
- PostgreSQL 15 ([Download](https://www.postgresql.org/download/))
- Docker & Docker Compose ([Download](https://www.docker.com/products/docker-desktop))
- Git ([Download](https://git-scm.com/))

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/sarekart.git
cd SareeKart
```

### 2. Set Up Frontend

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your API URL
REACT_APP_API_URL=http://localhost:5000/api

# Start development server
npm start
```

The frontend will be available at `http://localhost:3000`

### 3. Set Up Backend

```bash
cd ../backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with database credentials
# Make sure PostgreSQL is running first
```

### 4. Set Up Database

#### Option A: Using PostgreSQL Directly

```bash
# Create database
createdb sarekart_dev

# Run schema
psql -U postgres -d sarekart_dev -f ../database/schema.sql

# Start backend
npm run dev
```

#### Option B: Using Docker Compose

```bash
cd docker
docker-compose up -d

# Wait for services to start
sleep 10
docker-compose logs
```

### 5. Verify Installation

Check that all services are running:

```bash
# Frontend
curl http://localhost:3000

# Backend
curl http://localhost:5000/health

# Database
psql -h localhost -U postgres -c "SELECT version();"
```

## Environment Configuration

### Frontend Variables
Create `frontend/.env`:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Authentication
REACT_APP_JWT_SECRET=dev_secret_key

# Environment
REACT_APP_ENV=development
```

### Backend Variables
Create `backend/.env`:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sarekart_dev
DB_USER=postgres
DB_PASSWORD=postgres

# JWT Configuration
JWT_SECRET=dev_jwt_secret_key
JWT_EXPIRATION=7d

# AWS Configuration (Optional for local dev)
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=us-east-1
AWS_S3_BUCKET=

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

## Running the Application

### With Docker Compose

```bash
cd docker
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild images
docker-compose up -d --build
```

### Without Docker

Terminal 1 - Frontend:
```bash
cd frontend
npm start
```

Terminal 2 - Backend:
```bash
cd backend
npm run dev
```

Terminal 3 - Database (if not using Docker):
```bash
# Ensure PostgreSQL is running
psql -U postgres
```

## Database Seeding (Optional)

To populate initial data:

```bash
cd backend
npm run seed
```

## Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

## Troubleshooting

### Port Already in Use

If port 3000 or 5000 is already in use:

```bash
# Find process using port
lsof -i :3000  # or :5000

# Kill process
kill -9 <PID>
```

### Database Connection Error

Ensure PostgreSQL is running:

```bash
# macOS
brew services start postgresql

# Ubuntu
sudo systemctl start postgresql

# Windows
# Open Services and start PostgreSQL
```

### Docker Issues

```bash
# Remove all containers
docker-compose down -v

# Rebuild from scratch
docker-compose up -d --build

# View logs
docker-compose logs -f
```

### Module Not Found

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

1. Create a new branch for your feature
2. Make changes to frontend/backend
3. Test locally
4. Commit and push changes
5. Create Pull Request

## Useful Commands

### Frontend
```bash
npm start          # Start dev server
npm run build      # Production build
npm run test       # Run tests
npm run lint       # Lint code
```

### Backend
```bash
npm run dev        # Start with nodemon
npm start          # Start production
npm run test       # Run tests
npm run seed       # Seed database
```

### Database
```bash
# Connect to database
psql -h localhost -U postgres -d sarekart_dev

# Run migrations
npm run migrate

# Rollback migrations
npm run migrate:undo
```

### Docker
```bash
docker-compose up              # Start all services
docker-compose down            # Stop all services
docker-compose logs -f         # View logs
docker-compose restart         # Restart services
docker-compose ps              # Show running containers
```

## Additional Resources

- [React Documentation](https://react.dev)
- [Node.js Documentation](https://nodejs.org/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)
- [Kubernetes Documentation](https://kubernetes.io/docs/)

---

For more information, see [README.md](./README.md)
