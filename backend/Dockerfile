FROM node:20-alpine

WORKDIR /app

COPY backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

COPY backend ./backend
COPY database/seed.js ./database/seed.js

WORKDIR /app/backend

EXPOSE 5000

CMD ["sh", "-c", "node ../database/seed.js && node server.js"]
