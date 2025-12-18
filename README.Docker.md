# Docker Setup Guide for Node.js Todo App

## Overview

This guide explains the Docker configuration for this Node.js Express-based Todo application.

## Prerequisites

- Docker and Docker Compose installed
- Node.js 22 or later (for local development)

## Files Included

### Dockerfile

A multi-stage optimized Dockerfile using `node:22-alpine` as the base image. It:

- Sets the working directory to `/app`
- Installs production dependencies using `npm ci`
- Copies application source code
- Exposes port 3000
- Runs the Node.js application

### compose.yaml

The Docker Compose file defines:

- **app service**: The Node.js Express application
- **Port mapping**: Port 3000 exposed to the host
- **Watch configuration**: Enables automatic file syncing and rebuild on code changes

## Getting Started

### Build the Image

```bash
docker compose build
```

### Run with Watch Mode

```bash
docker compose up --watch
```

The `--watch` flag enables the Compose Watch feature, which:

- Syncs code changes from your host machine to the container instantly
- Automatically restarts the application when needed
- Allows for seamless development without rebuilding the image

### Without Watch Mode

```bash
docker compose up
```

## Development Workflow

1. Make changes to files in `backend/src`, `backend/routes`, or `backend/persistence`
2. Changes are automatically synced to the running container
3. The application automatically restarts (if using nodemon in development)
4. View logs in the terminal to verify changes

## Accessing the Application

- Local: http://localhost:3000
- API endpoints: http://localhost:3000/api/\*

## Stopping the Application

```bash
docker compose down
```

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, modify the compose.yaml:

```yaml
ports:
  - "8000:3000" # Maps host port 8000 to container port 3000
```

### Permission Issues

On Linux/Mac, you might need to run with `sudo`:

```bash
sudo docker compose up --watch
```

### Cache Issues

To rebuild without using cache:

```bash
docker compose build --no-cache
```
