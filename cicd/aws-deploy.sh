#!/bin/bash

# AWS Deployment Script for SareeKart
# This script handles ECR setup, EKS deployment, and configuration

set -e

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
AWS_REGION="${AWS_REGION:-us-east-1}"
AWS_ACCOUNT_ID="${AWS_ACCOUNT_ID}"
ECR_REPOSITORY_NAME="sarekart"
EKS_CLUSTER_NAME="sarekart-eks"
EKS_NODE_GROUP="sarekart-nodes"
EKS_NODES_COUNT=3
AWS_PROFILE="${AWS_PROFILE:-default}"

echo -e "${GREEN}=== SareeKart AWS Deployment ===${NC}\n"

# 1. Create ECR Repositories
echo -e "${YELLOW}Step 1: Creating ECR Repositories...${NC}"
aws ecr describe-repositories --repository-names "$ECR_REPOSITORY_NAME-backend" --region $AWS_REGION --profile $AWS_PROFILE 2>/dev/null || \
  aws ecr create-repository \
    --repository-name "$ECR_REPOSITORY_NAME-backend" \
    --region $AWS_REGION \
    --profile $AWS_PROFILE \
    --image-scan-on-push

aws ecr describe-repositories --repository-names "$ECR_REPOSITORY_NAME-frontend" --region $AWS_REGION --profile $AWS_PROFILE 2>/dev/null || \
  aws ecr create-repository \
    --repository-name "$ECR_REPOSITORY_NAME-frontend" \
    --region $AWS_REGION \
    --profile $AWS_PROFILE \
    --image-scan-on-push

echo -e "${GREEN}✓ ECR repositories created${NC}\n"

# 2. ECR Login
echo -e "${YELLOW}Step 2: Logging into ECR...${NC}"
aws ecr get-login-password --region $AWS_REGION --profile $AWS_PROFILE | \
  docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com

echo -e "${GREEN}✓ ECR login successful${NC}\n"

# 3. Build and Push Docker Images
echo -e "${YELLOW}Step 3: Building and Pushing Docker Images...${NC}"

# Backend
echo "Building backend image..."
docker build -f docker/Dockerfile.backend -t $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY_NAME-backend:latest .
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY_NAME-backend:latest

# Frontend
echo "Building frontend image..."
docker build -f docker/Dockerfile.frontend -t $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY_NAME-frontend:latest frontend/
docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com/$ECR_REPOSITORY_NAME-frontend:latest

echo -e "${GREEN}✓ Docker images pushed to ECR${NC}\n"

# 4. Create EKS Cluster (if not exists)
echo -e "${YELLOW}Step 4: Setting up EKS Cluster...${NC}"

CLUSTER_EXISTS=$(aws eks describe-cluster --name $EKS_CLUSTER_NAME --region $AWS_REGION --profile $AWS_PROFILE 2>/dev/null || echo "false")

if [ "$CLUSTER_EXISTS" = "false" ]; then
  echo "Creating EKS cluster..."
  aws eks create-cluster \
    --name $EKS_CLUSTER_NAME \
    --version 1.27 \
    --role-arn arn:aws:iam::$AWS_ACCOUNT_ID:role/eks-service-role \
    --resources-vpc-config subnetIds=subnet-12345,subnet-67890 \
    --region $AWS_REGION \
    --profile $AWS_PROFILE

  # Wait for cluster to be active
  echo "Waiting for cluster to be active..."
  aws eks wait cluster-active --name $EKS_CLUSTER_NAME --region $AWS_REGION --profile $AWS_PROFILE
else
  echo "EKS cluster already exists"
fi

echo -e "${GREEN}✓ EKS cluster ready${NC}\n"

# 5. Create Node Group (if not exists)
echo -e "${YELLOW}Step 5: Setting up EKS Node Group...${NC}"

NODE_GROUP_EXISTS=$(aws eks describe-nodegroup --cluster-name $EKS_CLUSTER_NAME --nodegroup-name $EKS_NODE_GROUP --region $AWS_REGION --profile $AWS_PROFILE 2>/dev/null || echo "false")

if [ "$NODE_GROUP_EXISTS" = "false" ]; then
  echo "Creating node group..."
  aws eks create-nodegroup \
    --cluster-name $EKS_CLUSTER_NAME \
    --nodegroup-name $EKS_NODE_GROUP \
    --scaling-config minSize=1,maxSize=$EKS_NODES_COUNT,desiredSize=$EKS_NODES_COUNT \
    --subnets subnet-12345 subnet-67890 \
    --node-role arn:aws:iam::$AWS_ACCOUNT_ID:role/NodeInstanceRole \
    --instance-types t3.medium \
    --region $AWS_REGION \
    --profile $AWS_PROFILE

  # Wait for node group to be active
  echo "Waiting for node group to be active..."
  aws eks wait nodegroup-active --cluster-name $EKS_CLUSTER_NAME --nodegroup-name $EKS_NODE_GROUP --region $AWS_REGION --profile $AWS_PROFILE
else
  echo "Node group already exists"
fi

echo -e "${GREEN}✓ Node group ready${NC}\n"

# 6. Configure kubectl
echo -e "${YELLOW}Step 6: Configuring kubectl...${NC}"
aws eks update-kubeconfig \
  --name $EKS_CLUSTER_NAME \
  --region $AWS_REGION \
  --profile $AWS_PROFILE

echo -e "${GREEN}✓ kubectl configured${NC}\n"

# 7. Create RDS PostgreSQL Instance
echo -e "${YELLOW}Step 7: Creating RDS PostgreSQL Instance...${NC}"

DB_INSTANCE_EXISTS=$(aws rds describe-db-instances --db-instance-identifier sarekart-db --region $AWS_REGION --profile $AWS_PROFILE 2>/dev/null || echo "false")

if [ "$DB_INSTANCE_EXISTS" = "false" ]; then
  echo "Creating RDS instance..."
  aws rds create-db-instance \
    --db-instance-identifier sarekart-db \
    --db-instance-class db.t3.micro \
    --engine postgres \
    --engine-version 15.3 \
    --master-username postgres \
    --master-user-password YourSecurePassword123! \
    --allocated-storage 20 \
    --storage-type gp3 \
    --backup-retention-period 7 \
    --enable-cloudwatch-logs-exports postgresql \
    --region $AWS_REGION \
    --profile $AWS_PROFILE

  echo "Waiting for RDS instance to be available..."
  aws rds wait db-instance-available --db-instance-identifier sarekart-db --region $AWS_REGION --profile $AWS_PROFILE
else
  echo "RDS instance already exists"
fi

echo -e "${GREEN}✓ RDS PostgreSQL instance ready${NC}\n"

# 8. Deploy Kubernetes Resources
echo -e "${YELLOW}Step 8: Deploying Kubernetes Resources...${NC}"

# Create namespace
kubectl create namespace sarekart --dry-run=client -o yaml | kubectl apply -f -

# Update image URIs in deployment files
sed -i "s|your_ecr_url|$AWS_ACCOUNT_ID.dkr.ecr.$AWS_REGION.amazonaws.com|g" kubernetes/*.yaml

# Apply configurations
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/secret.yaml
kubectl apply -f kubernetes/postgres-deployment.yaml
kubectl apply -f kubernetes/postgres-service.yaml
kubectl apply -f kubernetes/backend-deployment.yaml
kubectl apply -f kubernetes/backend-service.yaml
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
kubectl apply -f kubernetes/hpa.yaml

# Wait for deployments
kubectl rollout status deployment/backend-deployment -n sarekart
kubectl rollout status deployment/frontend-deployment -n sarekart

echo -e "${GREEN}✓ Kubernetes resources deployed${NC}\n"

# 9. Setup Ingress with NGINX and Let's Encrypt
echo -e "${YELLOW}Step 9: Setting up Ingress...${NC}"

# Install NGINX Ingress Controller
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm repo update
helm install ingress-nginx ingress-nginx/ingress-nginx --namespace ingress-nginx --create-namespace

# Install Cert Manager for Let's Encrypt
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml

# Apply Ingress
kubectl apply -f kubernetes/ingress.yaml

echo -e "${GREEN}✓ Ingress configured${NC}\n"

# 10. Get Service URLs
echo -e "${YELLOW}Step 10: Retrieving Service Information...${NC}"
echo -e "\n${GREEN}=== Deployment Complete ===${NC}\n"

echo "Backend Service:"
kubectl get svc backend-service -n sarekart
echo ""

echo "Frontend Service:"
kubectl get svc frontend-service -n sarekart
echo ""

echo "PostgreSQL RDS Endpoint:"
aws rds describe-db-instances --db-instance-identifier sarekart-db --region $AWS_REGION --profile $AWS_PROFILE --query 'DBInstances[0].Endpoint.Address' --output text

echo -e "\n${GREEN}✓ SareeKart deployed successfully on AWS!${NC}\n"
