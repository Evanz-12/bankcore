# Dockerfile for transaction-service
# Runs migrations automatically on container startup before starting the server.

FROM node:18-alpine

ENV NODE_ENV=production

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

RUN mkdir -p logs

EXPOSE 4002

CMD ["sh", "-c", "node src/db/migrate.js && node src/app.js"]
