# Stage 1: build the React app with Node.js
FROM node:24-alpine AS build

WORKDIR /frontend

# Install dependencies first: this layer is cached until package*.json change
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# Stage 2: serve the static build with nginx (no Node.js at runtime).
# The unprivileged image runs nginx as a non-root user.
FROM nginxinc/nginx-unprivileged:1.30-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /frontend/build /usr/share/nginx/html

EXPOSE 3000
