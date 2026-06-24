# Production Deployment Guide

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured
- kubectl installed and configured
- Docker installed
- Helm installed
- Domain name for SSL certificates

## AWS Infrastructure Setup

### 1. Create IAM Roles

#### EKS Service Role
```bash
aws iam create-role \
  --role-name eks-service-role \
  --assume-role-policy-document '{
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Principal": {"Service": "eks.amazonaws.com"},
      "Action": "sts:AssumeRole"
    }]
  }'

aws iam attach-role-policy \
  --role-name eks-service-role \
  --policy-arn arn:aws:iam::aws:policy/AmazonEKSServiceRolePolicy
```

#### Node Role
```bash
aws iam create-role \
  --role-name eks-node-role \
  --assume-role-policy-document '{
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Principal": {"Service": "ec2.amazonaws.com"},
      "Action": "sts:AssumeRole"
    }]
  }'

aws iam attach-role-policy \
  --role-name eks-node-role \
  --policy-arn arn:aws:iam::aws:policy/AmazonEKSWorkerNodePolicy

aws iam attach-role-policy \
  --role-name eks-node-role \
  --policy-arn arn:aws:iam::aws:policy/AmazonEKS_CNI_Policy

aws iam attach-role-policy \
  --role-name eks-node-role \
  --policy-arn arn:aws:iam::aws:policy/AmazonEC2ContainerRegistryReadOnly
```

### 2. Create VPC and Subnets

```bash
# Create VPC
VPC_ID=$(aws ec2 create-vpc \
  --cidr-block 10.0.0.0/16 \
  --query 'Vpc.VpcId' \
  --output text)

# Create subnets
SUBNET_1=$(aws ec2 create-subnet \
  --vpc-id $VPC_ID \
  --cidr-block 10.0.1.0/24 \
  --availability-zone us-east-1a \
  --query 'Subnet.SubnetId' \
  --output text)

SUBNET_2=$(aws ec2 create-subnet \
  --vpc-id $VPC_ID \
  --cidr-block 10.0.2.0/24 \
  --availability-zone us-east-1b \
  --query 'Subnet.SubnetId' \
  --output text)

# Enable DNS
aws ec2 modify-vpc-attribute \
  --vpc-id $VPC_ID \
  --enable-dns-hostnames
```

### 3. Create EKS Cluster

```bash
aws eks create-cluster \
  --name sarekart-eks \
  --version 1.27 \
  --role-arn arn:aws:iam::$(aws sts get-caller-identity --query Account --output text):role/eks-service-role \
  --resources-vpc-config subnetIds=$SUBNET_1,$SUBNET_2 \
  --logging '{"clusterLogging":[{"enabled":true,"types":["api","audit","authenticator","controllerManager","scheduler"]}]}'

# Wait for cluster to be active
aws eks wait cluster-active --name sarekart-eks
```

### 4. Create Node Group

```bash
aws eks create-nodegroup \
  --cluster-name sarekart-eks \
  --nodegroup-name sarekart-nodes \
  --scaling-config minSize=3,maxSize=10,desiredSize=3 \
  --subnets $SUBNET_1 $SUBNET_2 \
  --node-role arn:aws:iam::$(aws sts get-caller-identity --query Account --output text):role/eks-node-role \
  --instance-types t3.medium \
  --disk-size 50

# Wait for node group to be active
aws eks wait nodegroup-active --cluster-name sarekart-eks --nodegroup-name sarekart-nodes
```

### 5. Configure kubectl

```bash
aws eks update-kubeconfig \
  --name sarekart-eks \
  --region us-east-1

# Verify connection
kubectl get nodes
```

### 6. Create RDS PostgreSQL

```bash
aws rds create-db-instance \
  --db-instance-identifier sarekart-db \
  --db-instance-class db.t3.small \
  --engine postgres \
  --engine-version 15.3 \
  --master-username postgres \
  --master-user-password $(openssl rand -base64 32) \
  --allocated-storage 100 \
  --storage-type gp3 \
  --storage-encrypted \
  --backup-retention-period 30 \
  --multi-az \
  --publicly-accessible false \
  --enable-cloudwatch-logs-exports postgresql

# Get RDS endpoint
aws rds describe-db-instances \
  --db-instance-identifier sarekart-db \
  --query 'DBInstances[0].Endpoint.Address' \
  --output text
```

### 7. Create S3 Bucket

```bash
aws s3api create-bucket \
  --bucket sarekart-images-$(date +%s) \
  --region us-east-1

# Enable versioning
aws s3api put-bucket-versioning \
  --bucket sarekart-images-* \
  --versioning-configuration Status=Enabled

# Enable encryption
aws s3api put-bucket-encryption \
  --bucket sarekart-images-* \
  --server-side-encryption-configuration '{
    "Rules": [{
      "ApplyServerSideEncryptionByDefault": {
        "SSEAlgorithm": "AES256"
      }
    }]
  }'
```

### 8. Create ECR Repositories

```bash
aws ecr create-repository --repository-name sarekart-backend
aws ecr create-repository --repository-name sarekart-frontend
```

## Deploy to Kubernetes

### 1. Create Secrets

```bash
kubectl create namespace sarekart

# Create secret with database credentials
kubectl create secret generic app-secrets \
  --from-literal=DB_USER=postgres \
  --from-literal=DB_PASSWORD=$(openssl rand -base64 32) \
  --from-literal=DB_NAME=sarekart_prod \
  --from-literal=JWT_SECRET=$(openssl rand -base64 32) \
  --from-literal=AWS_ACCESS_KEY_ID=$AWS_ACCESS_KEY \
  --from-literal=AWS_SECRET_ACCESS_KEY=$AWS_SECRET_KEY \
  -n sarekart
```

### 2. Deploy Applications

```bash
# Update image URIs in kubernetes manifests
ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
sed -i "s|your_ecr_url|$ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com|g" kubernetes/*.yaml

# Apply all Kubernetes resources
kubectl apply -f kubernetes/namespace.yaml
kubectl apply -f kubernetes/configmap.yaml
kubectl apply -f kubernetes/secret.yaml
kubectl apply -f kubernetes/postgres-deployment.yaml
kubectl apply -f kubernetes/postgres-service.yaml
kubectl apply -f kubernetes/backend-deployment.yaml
kubectl apply -f kubernetes/backend-service.yaml
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
kubectl apply -f kubernetes/hpa.yaml
```

### 3. Install NGINX Ingress Controller

```bash
helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx
helm repo update

helm install nginx-ingress ingress-nginx/ingress-nginx \
  --namespace ingress-nginx \
  --create-namespace \
  --set controller.service.type=LoadBalancer \
  --set controller.service.externalTrafficPolicy=Local
```

### 4. Install Cert-Manager

```bash
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml

# Wait for cert-manager to be ready
kubectl wait --for=condition=available --timeout=300s deployment/cert-manager -n cert-manager
```

### 5. Configure SSL/TLS

```bash
# Create ClusterIssuer for Let's Encrypt
kubectl apply -f - <<EOF
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: admin@sarekart.com
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: nginx
EOF
```

### 6. Deploy Ingress

```bash
kubectl apply -f kubernetes/ingress.yaml
```

## Monitoring and Logging

### 1. Install Prometheus

```bash
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm install prometheus prometheus-community/kube-prometheus-stack \
  --namespace monitoring \
  --create-namespace
```

### 2. Install ELK Stack (Optional)

```bash
helm repo add elastic https://helm.elastic.co
helm install elasticsearch elastic/elasticsearch --namespace logging --create-namespace
helm install kibana elastic/kibana --namespace logging
helm install filebeat elastic/filebeat --namespace logging
```

### 3. Configure CloudWatch

```bash
# Enable cluster logging
aws eks update-cluster-logging --name sarekart-eks \
  --logging '{"clusterLogging":[{"enabled":true,"types":["api","audit","authenticator","controllerManager","scheduler"]}]}'
```

## Backup and Disaster Recovery

### 1. Configure RDS Backups

```bash
aws rds modify-db-instance \
  --db-instance-identifier sarekart-db \
  --backup-retention-period 30 \
  --preferred-backup-window "03:00-04:00" \
  --preferred-maintenance-window "sun:04:00-sun:05:00" \
  --apply-immediately
```

### 2. Create Snapshots

```bash
# Manual snapshot
aws rds create-db-snapshot \
  --db-instance-identifier sarekart-db \
  --db-snapshot-identifier sarekart-backup-$(date +%Y%m%d)

# Automated backups are enabled by retention period
```

### 3. Backup Kubernetes Persistent Volumes

```bash
# Create storage class for snapshots
kubectl apply -f - <<EOF
apiVersion: snapshot.storage.k8s.io/v1
kind: VolumeSnapshotClass
metadata:
  name: csi-ebs-snapshot-class
driver: ebs.csi.aws.com
deletionPolicy: Delete
EOF
```

## Security Hardening

### 1. Network Policies

```bash
kubectl apply -f - <<EOF
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: sarekart
spec:
  podSelector: {}
  policyTypes:
  - Ingress
  - Egress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-backend
  namespace: sarekart
spec:
  podSelector:
    matchLabels:
      app: backend
  policyTypes:
  - Ingress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          name: ingress-nginx
EOF
```

### 2. Pod Security Policies

```bash
kubectl apply -f - <<EOF
apiVersion: policy/v1beta1
kind: PodSecurityPolicy
metadata:
  name: restricted
spec:
  privileged: false
  allowPrivilegeEscalation: false
  requiredDropCapabilities:
    - ALL
  volumes:
    - 'configMap'
    - 'emptyDir'
    - 'projected'
    - 'secret'
    - 'downwardAPI'
    - 'persistentVolumeClaim'
  runAsUser:
    rule: 'MustRunAsNonRoot'
EOF
```

## Performance Tuning

### 1. Configure Resource Limits

```bash
# Already configured in deployment.yaml
# CPU: 500m (backend), 200m (frontend)
# Memory: 512Mi (backend), 256Mi (frontend)
```

### 2. Enable Cluster Autoscaling

```bash
aws autoscaling create-auto-scaling-group \
  --auto-scaling-group-name sarekart-asg \
  --launch-template LaunchTemplateName=sarekart-lt,Version='$Latest' \
  --min-size 3 \
  --max-size 10 \
  --desired-capacity 3
```

### 3. Configure Pod Disruption Budgets

```bash
kubectl apply -f - <<EOF
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: backend-pdb
  namespace: sarekart
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: backend
EOF
```

## Verification

### Check Cluster Status

```bash
# Cluster info
kubectl cluster-info

# Nodes
kubectl get nodes

# Namespaces
kubectl get namespaces

# Pods
kubectl get pods -n sarekart

# Services
kubectl get svc -n sarekart

# Ingress
kubectl get ingress -n sarekart
```

### Test Application

```bash
# Get frontend URL
FRONTEND_URL=$(kubectl get svc frontend-service -n sarekart -o jsonpath='{.status.loadBalancer.ingress[0].hostname}')

# Test frontend
curl -I http://$FRONTEND_URL

# Get backend URL
BACKEND_URL=$(kubectl get svc backend-service -n sarekart -o jsonpath='{.status.loadBalancer.ingress[0].hostname}')

# Test backend
curl http://$BACKEND_URL/health
```

## Troubleshooting

### View Logs

```bash
# Pod logs
kubectl logs -n sarekart <pod-name>

# Previous logs (if pod crashed)
kubectl logs -n sarekart <pod-name> --previous

# Container logs
kubectl logs -n sarekart <pod-name> -c <container-name>

# Watch logs
kubectl logs -n sarekart <pod-name> -f
```

### Describe Resources

```bash
kubectl describe pod -n sarekart <pod-name>
kubectl describe svc -n sarekart <service-name>
kubectl describe ingress -n sarekart <ingress-name>
```

### Scale Deployments

```bash
# Manual scaling
kubectl scale deployment backend-deployment -n sarekart --replicas=5

# Check scaling
kubectl get hpa -n sarekart -w
```

---

For more information, see [README.md](./README.md)
