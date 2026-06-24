# SareeKart Quick Reference Guide

## 🚀 Quick Commands

### Start Project
```bash
docker-compose up -d          # Start all services
docker-compose logs -f        # View logs
docker-compose down           # Stop all services
```

### Access Application
```
Frontend: http://localhost:3000
Backend API: http://localhost:5000/api
Database: localhost:5432
```

### Test Credentials (local dev)
```
Email: test@sarekart.com
Password: Test123456
```

## 📁 Important Files

| File | Purpose |
|------|---------|
| `docker-compose.yml` | Local dev setup |
| `backend/.env.local` | Backend config |
| `frontend/.env.local` | Frontend config |
| `kubernetes/*.yaml` | K8s manifests |
| `cicd/azure-pipelines.yml` | CI/CD pipeline |
| `cicd/aws-deploy.sh` | AWS setup script |

## 🔌 Key API Endpoints

```
POST /api/auth/register               # Sign up
POST /api/auth/login                  # Sign in
GET /api/sarees                        # List products
POST /api/orders                       # Create order
GET /api/orders                        # Get user orders
GET /api/admin/stats                   # Admin dashboard
```

## 📊 Database Tables

- `users` - User accounts and authentication
- `sarees` - Product catalog
- `orders` - Customer orders
- `reviews` - Product reviews
- `wishlists` - Saved items

## 🐳 Docker Compose Services

| Service | Port | Health Check |
|---------|------|--------------|
| PostgreSQL | 5432 | pg_isready |
| Backend | 5000 | /health |
| Frontend | 3000 | GET / |

## 🔑 Environment Variables

### Backend (.env.local)
```env
NODE_ENV=development
DB_HOST=postgres
JWT_SECRET=your_jwt_secret_key_here
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
```

### Frontend (.env.local)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔄 Common Tasks

### View Backend Logs
```bash
docker-compose logs backend
```

### View Frontend Logs
```bash
docker-compose logs frontend
```

### Access Database
```bash
docker exec -it sarekart-db psql -U sarekart_user -d sarekart_db
```

### Run Backend Tests
```bash
docker exec sarekart-backend npm test
```

### Run Frontend Tests
```bash
docker exec sarekart-frontend npm test
```

## 🚀 Production Deployment

### Prerequisites
- AWS Account with IAM permissions
- Azure DevOps project
- Domain name

### Steps
1. Update `.env` files with production credentials
2. Run: `bash cicd/aws-deploy.sh`
3. Push code to Azure DevOps repository
4. Pipeline automatically deploys to EKS

## 🐛 Troubleshooting

### Containers not starting
```bash
docker-compose logs
docker ps -a
docker-compose down -v && docker-compose up -d
```

### Port already in use
```bash
# Change port in docker-compose.yml
# Or kill process: lsof -i :3000
```

### Database connection error
```bash
# Wait for PostgreSQL to start
docker-compose exec postgres pg_isready
```

### Frontend can't reach backend
```bash
# Check REACT_APP_API_URL in frontend/.env.local
# Verify backend is running: curl http://localhost:5000/health
```

## 📚 Documentation

- [README.md](./README.md) - Project overview
- [COMPLETION_STATUS.md](./COMPLETION_STATUS.md) - Full status report
- [docs/LOCAL_SETUP.md](./docs/LOCAL_SETUP.md) - Local dev guide
- [docs/PRODUCTION_DEPLOYMENT.md](./docs/PRODUCTION_DEPLOYMENT.md) - Production guide
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guidelines

## 🎯 Project Checklist

- [x] Frontend (React 18.2) - Complete
- [x] Backend (Node.js/Express) - Complete
- [x] Database (PostgreSQL) - Complete
- [x] Docker Containerization - Complete
- [x] Kubernetes Orchestration - Complete
- [x] CI/CD Pipeline - Complete
- [x] AWS Integration - Complete
- [x] Documentation - Complete
- [x] Security Implementation - Complete
- [x] Testing Setup - Complete

## 💡 Tips

1. **First Time Setup**: Run `npm install` in both frontend and backend directories
2. **Hot Reload**: Volumes are mounted in docker-compose for auto-reload
3. **Database Reset**: Use `docker-compose down -v` to remove volumes
4. **Production Build**: Use `docker-compose -f docker-compose.prod.yml up`
5. **K8s Debugging**: Use `kubectl describe pod <pod-name>` for detailed info

## 🆘 Support

- Check logs: `docker-compose logs -f`
- Review documentation in `docs/`
- See troubleshooting section above
- Check GitHub Issues for similar problems

---

**Happy Coding!** 🎀

Last Updated: 2026-06-24
