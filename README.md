# SareeKart - Premium E-Commerce Platform for Sarees

## 🎀 Project Overview

**SareeKart** is a full-stack, production-ready e-commerce platform specializing in premium sarees. It provides a seamless shopping experience with modern features including product browsing, cart management, orders, wishlist, and comprehensive admin controls.

---

## 🌟 Features

### User Features
- ✅ **User Authentication** - Secure registration and login with JWT
- ✅ **Product Browsing** - Advanced search, filtering by category, color, fabric type, occasion
- ✅ **Shopping Cart** - Add/remove items, quantity management, persistent storage
- ✅ **Wishlist** - Save favorite items for later
- ✅ **Orders** - Place orders, track status (pending, processing, shipped, delivered)
- ✅ **Reviews & Ratings** - Rate and review purchased items
- ✅ **User Profile** - Manage account, change password, view order history

### Admin Features
- 📊 **Dashboard** - Real-time analytics and statistics
- 📦 **Product Management** - Add, edit, delete sarees with image uploads
- 📋 **Order Management** - View all orders, update status
- 👥 **User Management** - Manage users, roles, deactivate accounts
- 📈 **Sales Reports** - Detailed sales analytics and trends

### Technical Features
- 🔐 **JWT Authentication** with bcryptjs hashing
- 📁 **AWS S3** integration for image uploads
- 🚀 **Docker & Docker Compose** for containerization
- ☸️ **Kubernetes** deployment on AWS EKS
- 🔄 **CI/CD Pipeline** with Azure DevOps
- 📦 **PostgreSQL** with normalized schema
- 🔄 **Auto-scaling** with Horizontal Pod Autoscaling (HPA)
- 🌐 **HTTPS/SSL** with Let's Encrypt & Cert-Manager

---

## 🏗️ Technology Stack

### Frontend
- **React 18.2** - UI framework
- **Material-UI 5.14** - Component library
- **React Router 6** - Navigation
- **Axios** - HTTP client
- **Formik & Yup** - Form management & validation
- **Context API** - State management

### Backend
- **Node.js 18** - Runtime
- **Express 4.18** - Web framework
- **Sequelize** - ORM
- **PostgreSQL 15** - Database
- **JWT** - Authentication
- **Multer** - File uploads
- **bcryptjs** - Password hashing

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Local orchestration
- **Kubernetes (EKS)** - Production orchestration
- **AWS** - Cloud provider (S3, RDS, ECR, EKS)
- **NGINX** - Ingress controller
- **Cert-Manager** - SSL/TLS certificates

### CI/CD
- **Azure DevOps** - Pipeline & repository
- **AWS ECR** - Container registry
- **kubectl** - Kubernetes management

---

## 📂 Project Structure

```
SareeKart/
├── frontend/                  # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── context/          # Auth & Cart context
│   │   ├── routes/           # Private/Admin routes
│   │   ├── utils/            # Helper functions
│   │   ├── App.js
│   │   └── index.js
│   ├── public/               # Static assets
│   ├── package.json
│   ├── Dockerfile
│   └── .env.local
│
├── backend/                   # Express Backend
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── services/         # Business logic
│   │   ├── models/           # Database models
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Auth, validation
│   │   ├── config/           # Configuration
│   │   ├── utils/            # Utilities
│   │   └── index.js
│   ├── tests/                # Test files
│   ├── package.json
│   ├── Dockerfile
│   └── .env.local
│
├── database/                  # Database setup
│   ├── schema.sql            # Database schema
│   └── seeds.sql             # Sample data
│
├── kubernetes/               # K8s manifests
│   ├── backend-deployment.yaml
│   ├── frontend-deployment.yaml
│   ├── postgres-deployment.yaml
│   ├── services.yaml
│   ├── ingress.yaml
│   ├── hpa.yaml
│   ├── configmap.yaml
│   └── secrets.yaml
│
├── docker-compose.yml        # Local dev setup
├── azure-pipelines.yml       # CI/CD pipeline
├── aws-deploy.sh             # AWS infrastructure setup
├── docs/
│   ├── README.md
│   ├── LOCAL_SETUP.md
│   └── PRODUCTION_DEPLOYMENT.md
└── .gitignore
```

---

## 🚀 Quick Start

### Local Development Setup

1. **Prerequisites**
   ```bash
   Node.js 18+, PostgreSQL 15, Docker, Docker Compose
   ```

2. **Clone Repository**
   ```bash
   git clone <repository-url>
   cd SareeKart
   ```

3. **Start with Docker Compose**
   ```bash
   docker-compose up -d
   ```

4. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api
   - Database: localhost:5432

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Products (Sarees)
- `GET /api/sarees` - Get all sarees (with pagination)
- `GET /api/sarees/:id` - Get single saree details
- `GET /api/sarees/search` - Search sarees
- `GET /api/sarees/filter` - Advanced filter

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `POST /api/orders/:id/cancel` - Cancel order

### Reviews
- `GET /api/sarees/:sareeId/reviews` - Get reviews for saree
- `POST /api/sarees/:sareeId/reviews` - Add review
- `DELETE /api/sarees/:sareeId/reviews/:reviewId` - Delete review

### Wishlist
- `GET /api/wishlist` - Get wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:sareeId` - Remove from wishlist

### Admin Routes (Requires Admin Role)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/sales-report` - Sales analytics
- `POST /api/admin/sarees` - Create saree
- `PUT /api/admin/sarees/:id` - Update saree
- `DELETE /api/admin/sarees/:id` - Delete saree
- `GET /api/admin/orders` - All orders
- `PUT /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/users` - All users
- `PUT /api/admin/users/:id/role` - Update user role

---

## 🐳 Docker Setup

### Local Development
```bash
# Start all services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f
```

### Production Deployment
1. Build images: `docker build -t sarekart-frontend ./frontend`
2. Push to registry: `docker push <registry>/sarekart-frontend`
3. Deploy with Kubernetes manifests

---

## ☸️ Kubernetes Deployment

```bash
# Set up AWS EKS cluster
bash aws-deploy.sh

# Deploy to existing cluster
kubectl apply -f kubernetes/

# Check deployment status
kubectl get deployments
kubectl get pods
kubectl get svc

# View application
kubectl port-forward svc/sarekart-frontend 3000:3000
```

---

## 🔄 CI/CD Pipeline (Azure DevOps)

The `azure-pipelines.yml` includes:
1. **BuildFrontend** - React build
2. **BuildBackend** - Node.js build
3. **RunTests** - Unit & integration tests
4. **DockerBuild** - Build Docker images
5. **PushToECR** - Push to AWS ECR registry
6. **DeployToEKS** - Deploy to AWS EKS cluster
7. **SmokeTest** - Validate deployment

---

## 📝 Environment Variables

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

### Backend (.env.local)
```
DB_HOST=localhost
DB_USER=sarekart_user
DB_PASSWORD=secure_password_123
JWT_SECRET=your_jwt_secret_key_here
AWS_ACCESS_KEY_ID=your_aws_key
S3_BUCKET_NAME=sarekart-uploads
```

---

## 🔒 Security Features

- ✅ JWT-based authentication with expiry
- ✅ Bcryptjs password hashing
- ✅ Role-based access control (RBAC)
- ✅ CORS configuration
- ✅ SQL injection prevention (ORM)
- ✅ Input validation (Joi & Yup)
- ✅ HTTPS/SSL with Let's Encrypt
- ✅ Health checks & graceful shutdown

---

## 📊 Database Schema

### Users Table
- id (UUID Primary Key)
- email (Unique)
- password (Hashed)
- firstName, lastName
- phone
- role (user/admin)
- isActive
- createdAt, updatedAt

### Sarees Table
- id (UUID)
- name, description
- price, discount
- category, fabricType, occasion, color
- stock
- images (JSON array)
- averageRating, reviewCount
- createdAt, updatedAt

### Orders Table
- id (UUID)
- userId (FK)
- items (JSON)
- totalAmount
- status (pending/processing/shipped/delivered/cancelled)
- paymentStatus
- shippingAddress
- createdAt, updatedAt

### Reviews Table
- id (UUID)
- userId (FK), sareeId (FK)
- rating (1-5)
- text
- createdAt, updatedAt

### Wishlists Table
- id (UUID)
- userId (FK), sareeId (FK)
- createdAt, updatedAt

---

## 🧪 Testing

```bash
# Frontend tests
cd frontend && npm test

# Backend tests
cd backend && npm test

# E2E tests
npm run test:e2e
```

---

## 📚 Documentation

- [Local Setup Guide](./docs/LOCAL_SETUP.md)
- [Production Deployment Guide](./docs/PRODUCTION_DEPLOYMENT.md)
- [API Documentation](./docs/API.md)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Submit a pull request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🎯 Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] Advanced analytics dashboard
- [ ] Redis caching layer
- [ ] API rate limiting
- [ ] Real-time notifications (WebSocket)
- [ ] Mobile app (React Native)
- [ ] Recommendation engine (ML)

---

## 📧 Support

For issues, questions, or suggestions:
- Email: support@sarekart.com
- Issue Tracker: [GitHub Issues](https://github.com/sarekart/issues)

---

**Made with ❤️ for saree lovers everywhere** 🎀
