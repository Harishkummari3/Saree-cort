#!/bin/bash

# SareeKart Project Setup & Validation Script
# This script validates the project structure and helps with setup

set -e

echo "🎀 SareeKart Project Setup & Validation"
echo "========================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if required tools are installed
check_tool() {
  if command -v $1 &> /dev/null; then
    echo -e "${GREEN}✓${NC} $1 is installed"
  else
    echo -e "${RED}✗${NC} $1 is NOT installed"
    exit 1
  fi
}

echo "Checking prerequisites..."
check_tool "node"
check_tool "npm"
check_tool "docker"
check_tool "docker-compose"
echo ""

# Check project structure
echo "Checking project structure..."
required_dirs=(
  "frontend"
  "backend"
  "database"
  "kubernetes"
  "docs"
  "cicd"
)

for dir in "${required_dirs[@]}"; do
  if [ -d "$dir" ]; then
    echo -e "${GREEN}✓${NC} Directory: $dir"
  else
    echo -e "${RED}✗${NC} Directory missing: $dir"
    exit 1
  fi
done
echo ""

# Check key files
echo "Checking key files..."
required_files=(
  "docker-compose.yml"
  "README.md"
  "COMPLETION_STATUS.md"
  ".gitignore"
  "frontend/package.json"
  "backend/package.json"
  "backend/.env.local"
  "frontend/.env.local"
  "kubernetes/backend-deployment.yaml"
  "kubernetes/frontend-deployment.yaml"
  "database/schema.sql"
  "cicd/azure-pipelines.yml"
  "cicd/aws-deploy.sh"
)

for file in "${required_files[@]}"; do
  if [ -f "$file" ]; then
    echo -e "${GREEN}✓${NC} File: $file"
  else
    echo -e "${YELLOW}⚠${NC} File not found: $file"
  fi
done
echo ""

# Display next steps
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Update configuration files:"
echo "   - frontend/.env.local (API URL)"
echo "   - backend/.env.local (DB credentials, JWT secret, AWS keys)"
echo ""
echo "2. Start local development:"
echo "   ${YELLOW}docker-compose up -d${NC}"
echo ""
echo "3. Access the application:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend: http://localhost:5000/api"
echo ""
echo "4. View logs:"
echo "   ${YELLOW}docker-compose logs -f${NC}"
echo ""
echo "5. For production deployment:"
echo "   - Run: ${YELLOW}bash cicd/aws-deploy.sh${NC}"
echo "   - Configure AWS credentials first"
echo ""
echo -e "${GREEN}Setup validation complete!${NC}"
echo ""
