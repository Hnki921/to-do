# Stage 1: Build the frontend
FROM node:20-alpine AS frontend-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Setup backend and bundle everything
FROM node:20-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install --ignore-scripts
COPY backend/ ./
COPY --from=frontend-build /app/client/dist ./src/static
EXPOSE 3000
CMD ["node", "src/index.js"]
