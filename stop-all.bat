@echo off
echo Stopping all containers and cleaning up...

echo 1. Stopping Docker containers...
docker-compose -f docker/docker-compose.yml down

echo 2. Removing any orphaned containers...
docker container prune -f

echo.
echo Cleanup complete! You can now run start-all.bat to start fresh.
pause
