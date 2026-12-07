FROM node:22-bookworm-slim

WORKDIR /app
ENV NODE_ENV=production PORT=3000 SQLITE_PATH=/app/data/notes.db
RUN mkdir -p /app/data && chown node:node /app/data

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js db.js ./
COPY routes ./routes

USER node
EXPOSE 3000
CMD ["node", "server.js"]
