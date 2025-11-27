@echo off
echo Stopping and removing old containers...
docker-compose -f docker/docker-compose.yml down

echo Rebuilding and starting containers...
docker-compose -f docker/docker-compose.yml up -d --build

echo Docker fixed! Please try running start-all.bat again.
pause
