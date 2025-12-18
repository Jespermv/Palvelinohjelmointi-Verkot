Run App:

terminal:
docker compose up --watch

App running at http://localhost:3000

Commands:
docker compose up --watch: Start with hot-reload
docker compose up: Start normally
docker compose down: Stop all services
docker compose logs app: View app logs
docker compose logs mysql: View database logs
docker ps: List containers

Setup:

1. Created Node.js Express backend
2. Ran docker init
3. Added MySQL service
4. Configured watch mode for file syncing
5. Set host to 0.0.0.0:3000
6. Tested docker compose up --watch

Commands Used in Setup:
docker init
docker compose build
docker compose up --watch
docker compose down
docker compose logs app
docker compose logs mysql
docker ps
docker ps -a
docker stop <container_id>
docker rm <container_id>
docker system prune

Services:

App: localhost:3000
MySQL: localhost:3306
Database: todo_db (root/root_password)

Screenshots:
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
