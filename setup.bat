@echo off
REM SareeKart Project Setup & Validation Script (Windows)
REM This script validates the project structure and helps with setup

echo 🎀 SareeKart Project Setup^&Validation
echo ======================================
echo.

REM Check if required tools are installed
echo Checking prerequisites...

where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo [OK] Node.js is installed
) else (
  echo [ERROR] Node.js is NOT installed
  exit /b 1
)

where docker >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo [OK] Docker is installed
) else (
  echo [ERROR] Docker is NOT installed
  exit /b 1
)

where docker-compose >nul 2>nul
if %ERRORLEVEL% EQU 0 (
  echo [OK] Docker Compose is installed
) else (
  echo [ERROR] Docker Compose is NOT installed
  exit /b 1
)

echo.
echo Checking project structure...

REM Check directories
for %%D in (frontend backend database kubernetes docs cicd) do (
  if exist "%%D\" (
    echo [OK] Directory: %%D
  ) else (
    echo [ERROR] Directory missing: %%D
    exit /b 1
  )
)

echo.
echo Checking key files...

REM Check files
for %%F in (docker-compose.yml README.md COMPLETION_STATUS.md .gitignore) do (
  if exist "%%F" (
    echo [OK] File: %%F
  ) else (
    echo [WARNING] File not found: %%F
  )
)

echo.
echo Next Steps:
echo 1. Update configuration files:
echo    - frontend\.env.local (API URL)
echo    - backend\.env.local (DB credentials, JWT secret, AWS keys)
echo.
echo 2. Start local development:
echo    docker-compose up -d
echo.
echo 3. Access the application:
echo    - Frontend: http://localhost:3000
echo    - Backend: http://localhost:5000/api
echo.
echo 4. View logs:
echo    docker-compose logs -f
echo.
echo 5. For production deployment:
echo    - Run: bash cicd\aws-deploy.sh
echo    - Configure AWS credentials first
echo.
echo Setup validation complete!
echo.
