@echo off
echo Starting IAM SSO Project (Dockerized)...

echo 1. Building and Starting All Docker Containers...
docker-compose -f docker/docker-compose.yml up -d --build

echo 2. Waiting for Keycloak to be ready and running setup script...
cd scripts
call npm install
node setup-keycloak.js
cd ..

echo Project started! 
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo Keycloak: http://localhost:8080
echo.
echo Note: Frontend is now running on port 3000 (mapped from container).
pause
