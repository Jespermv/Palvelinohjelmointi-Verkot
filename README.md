Run App:

terminal:
docker compose up --watch.

App running at http://localhost:3000

Commands:

1. docker compose up --watch: Start with hot-reload
2. docker compose up: Start normally
3. docker compose down: Stop all services
4. docker compose logs app: View app logs
5. docker compose logs mysql: View database logs
6. docker ps: List containers

Setup:

1. Created Node.js Express backend
2. Ran docker init
3. Added MySQL service
4. Configured watch mode for file syncing
5. Set host to 0.0.0.0:3000
6. Tested docker compose up --watch

Commands Used in Setup:

1. docker init
2. docker compose build
3. docker compose up --watch
4. docker compose down
5. docker compose logs app
6. docker compose logs mysql
7. docker ps
8. docker ps -a
9. docker stop <container_id>
10. docker rm <container_id>
11. docker system prune

Services:

1. App: localhost:3000
2. MySQL: localhost:3306
3. Database: todo_db (root/root_password)

Screenshots:
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
