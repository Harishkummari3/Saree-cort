# SareeKart - Premium E-Commerce Platform

A production-ready, full-stack saree e-commerce application built with React, Node.js, PostgreSQL, Docker, Kubernetes, and AWS.

## 🎯 Features

### User Features
- ✅ User Registration & Authentication (JWT)
- ✅ Browse & Search Sarees
- ✅ Advanced Filtering (Category, Price, Color)
- ✅ Product Details with Reviews
- ✅ Shopping Cart Management
- ✅ Wishlist Management
- ✅ Order Checkout
- ✅ Order History & Tracking
- ✅ User Profile Management
- ✅ Product Ratings & Reviews

### Admin Features
- 📊 Comprehensive Dashboard
- 📦 Product Management (Add/Edit/Delete)
- 📤 Image Upload to AWS S3
- 📋 Order Management
- 👥 User Management
- 📈 Sales Analytics & Reports

## 📋 Project Structure

```
SareeKart/
├── frontend/                 # React.js Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── context/         # Context API (Auth, Cart)
│   │   ├── routes/          # Route components
│   │   └── utils/           # Helper functions
│   ├── package.json
│   └── .env.example
│
├── backend/                  # Node.js/Express Backend
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── config/          # Configuration
│   │   └── utils/           # Helper utilities
│   ├── package.json
│   └── .env.example
│
├── database/                 # Database schema
│   └── schema.sql
│
├── docker/                   # Docker configurations
│   ├── Dockerfile.frontend
│   ├── Dockerfile.backend
│   ├── docker-compose.yml
│   └── .dockerignore
│
├── kubernetes/               # K8s manifests
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── secret.yaml
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   ├── postgres-deployment.yaml
│   ├── ingress.yaml
│   └── hpa.yaml
│
├── cicd/                     # CI/CD configuration
│   ├── azure-pipelines.yml
│   └── aws-deploy.sh
│
└── docs/                     # Documentation
    ├── SETUP.md
    ├── API.md
    └── DEPLOYMENT.md
```

## 🛠️ Technology Stack

### Frontend
- **React.js** 18.2
- **Material-UI** 5.14
- **Axios** for HTTP requests
- **Formik & Yup** for form validation
- **React Router** for navigation
- **Context API** for state management

### Backend
- **Node.js** 18
- **Express.js** 4.18
- **PostgreSQL** 15
- **Sequelize** ORM
- **JWT** for authentication
- **AWS S3** for image storage
- **Multer** for file uploads

### DevOps & Cloud
- **Docker** & Docker Compose
- **Kubernetes** (AWS EKS)
- **AWS Services** (ECR, S3, RDS)
- **Azure DevOps Pipelines**
- **NGINX Ingress Controller**
- **Cert-Manager** (Let's Encrypt SSL)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- kubectl
- AWS CLI
- PostgreSQL (for local development)

### Local Development

1. **Clone the repository**
```bash
cd SareeKart
```

2. **Setup Environment Variables**
```bash
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

3. **Start with Docker Compose**
```bash
cd docker
docker-compose up -d
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Database: localhost:5432

### Manual Setup

**Frontend:**
```bash
cd frontend
npm install
npm start
```

**Backend:**
```bash
cd backend
npm install
npm run dev
```

## 🔐 Security Features

- ✅ **JWT Authentication** with secure token validation
- ✅ **Password Hashing** using bcryptjs
- ✅ **Role-Based Access Control** (RBAC)
- ✅ **CORS** configuration for secure API access
- ✅ **Helmet** middleware for security headers
- ✅ **Rate Limiting** to prevent abuse
- ✅ **Input Validation** with Joi & Yup
- ✅ **Error Handling** with proper HTTP status codes
- ✅ **Environment Variables** for sensitive data

## 📱 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - User login
GET    /api/auth/profile       - Get user profile
PUT    /api/auth/profile       - Update profile
PUT    /api/auth/change-password - Change password
```

### Saree Endpoints
```
GET    /api/sarees             - Get all sarees
GET    /api/sarees/:id         - Get saree by ID
GET    /api/sarees/search      - Search sarees
GET    /api/sarees/filter      - Filter sarees
POST   /api/sarees/:id/reviews - Add review (Auth required)
GET    /api/sarees/:id/reviews - Get reviews
```

### Order Endpoints
```
POST   /api/orders             - Create order (Auth required)
GET    /api/orders             - Get user orders (Auth required)
GET    /api/orders/:id         - Get order details (Auth required)
POST   /api/orders/:id/cancel  - Cancel order (Auth required)
```

### Wishlist Endpoints
```
GET    /api/wishlist           - Get wishlist (Auth required)
POST   /api/wishlist           - Add to wishlist (Auth required)
DELETE /api/wishlist/:sareeId  - Remove from wishlist (Auth required)
```

### Admin Endpoints
```
GET    /api/admin/stats        - Dashboard stats (Admin only)
GET    /api/admin/sales-report - Sales report (Admin only)
POST   /api/admin/sarees       - Create saree (Admin only)
PUT    /api/admin/sarees/:id   - Update saree (Admin only)
DELETE /api/admin/sarees/:id   - Delete saree (Admin only)
GET    /api/admin/orders       - Get all orders (Admin only)
GET    /api/admin/users        - Get all users (Admin only)
```

## 🐳 Docker Deployment

### Build Images
```bash
# Frontend
docker build -f docker/Dockerfile.frontend -t sarekart-frontend:latest .

# Backend
docker build -f docker/Dockerfile.backend -t sarekart-backend:latest .
```

### Run with Docker Compose
```bash
cd docker
docker-compose up -d
docker-compose logs -f
```

### Stop Services
```bash
docker-compose down
```

## ☸️ Kubernetes Deployment

### Prerequisites
- kubectl configured
- AWS EKS cluster created
- AWS CLI configured

### Deploy to EKS
```bash
# Create namespace
kubectl create namespace sarekart

# Apply configurations
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/secret.yaml

# Deploy databases
kubectl apply -f kubernetes/postgres-deployment.yaml
kubectl apply -f kubernetes/postgres-service.yaml

# Deploy applications
kubectl apply -f kubernetes/backend-deployment.yaml
kubectl apply -f kubernetes/backend-service.yaml
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml

# Configure scaling
kubectl apply -f kubernetes/hpa.yaml

# Setup ingress
kubectl apply -f kubernetes/ingress.yaml
```

### Monitor Deployments
```bash
# Check pod status
kubectl get pods -n sarekart

# View pod logs
kubectl logs -n sarekart <pod-name>

# Describe deployment
kubectl describe deployment backend-deployment -n sarekart

# Watch rollout status
kubectl rollout status deployment/backend-deployment -n sarekart
```

## 🔄 CI/CD Pipeline

### Azure DevOps Stages
1. **Build Frontend** - Build React app
2. **Build Backend** - Build Node.js app
3. **Run Tests** - Unit tests
4. **Docker Build** - Build Docker images
5. **Push to ECR** - Push to AWS ECR
6. **Deploy to EKS** - Deploy to Kubernetes
7. **Smoke Testing** - Health checks

### Pipeline Configuration
```bash
# Update Azure DevOps repository with azure-pipelines.yml
git add cicd/azure-pipelines.yml
git commit -m "Add CI/CD pipeline"
git push
```

## 📊 Database Schema

### Users Table
- id (UUID, PK)
- firstName, lastName (String)
- email (String, Unique)
- phone (String)
- password (String, hashed)
- role (Enum: user, admin)
- isActive (Boolean)
- lastLogin (Timestamp)

### Sarees Table
- id (UUID, PK)
- name, description (String, Text)
- price, discount (Decimal)
- category, color, fabricType, occasion (String)
- stock (Integer)
- images (JSON)
- averageRating, reviewCount (Decimal, Integer)
- isActive (Boolean)

### Orders Table
- id (UUID, PK)
- userId (UUID, FK)
- items (JSON)
- totalAmount (Decimal)
- status (Enum: pending, processing, shipped, delivered, cancelled)
- paymentMethod, paymentStatus (String, Enum)
- shippingAddress (JSON)
- trackingNumber (String)

### Reviews Table
- id (UUID, PK)
- sareeId, userId (UUID, FK)
- rating (Integer: 1-5)
- text (Text)

### Wishlists Table
- id (UUID, PK)
- userId, sareeId (UUID, FK)
- Unique constraint on (userId, sareeId)

## 🌐 Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_JWT_SECRET=your_jwt_secret_key
REACT_APP_ENV=development
```

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sarekart_dev
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your_jwt_secret_key
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_REGION=us-east-1
AWS_S3_BUCKET=your_bucket
CORS_ORIGIN=http://localhost:3000
```

## 📈 Performance Optimization

- ✅ Multi-stage Docker builds
- ✅ Horizontal Pod Autoscaling (HPA)
- ✅ Database indexing on frequently queried columns
- ✅ CDN integration for static assets
- ✅ API response caching
- ✅ Image optimization and compression

## 🧪 Testing

### Run Frontend Tests
```bash
cd frontend
npm run test
```

### Run Backend Tests
```bash
cd backend
npm run test
```

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- **SareeKart Development Team**

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Last Updated:** 2024
**Version:** 1.0.0
