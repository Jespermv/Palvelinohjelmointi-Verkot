# syntax=docker/dockerfile:1

FROM node:22-alpine

WORKDIR /app

# Install build dependencies for native modules
RUN apk add --no-cache python3 py3-setuptools make g++

COPY backend/package*.json ./

RUN npm install

COPY backend/src ./src

EXPOSE 3000

CMD ["node", "src/index.js"]
