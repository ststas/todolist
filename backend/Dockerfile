FROM node:24-alpine

WORKDIR /backend

# Dependencies first: this layer is cached until package*.json changes.
# Production dependencies only (jsonwebtoken is already among them)
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund

COPY . .

# Run as the unprivileged user of the node image, not as root
USER node

EXPOSE 4000
CMD ["node", "app.js"]
