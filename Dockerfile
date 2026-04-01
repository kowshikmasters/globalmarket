# ── Stage 1: Build ─────────────────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Install shared deps first for better layer caching
COPY shared/ ./shared/

# Build client
COPY client/package*.json ./client/
RUN cd client && npm ci

COPY client/ ./client/
RUN cd client && npm run build

# Build server
COPY server/package*.json ./server/
RUN cd server && npm ci

COPY server/ ./server/
RUN cd server && npm run build

# Prune to production deps only, then remove build-only tools that leaked into deps
RUN cd server && npm prune --omit=dev && \
    rm -rf node_modules/typescript node_modules/ts-node-dev node_modules/ts-node \
           node_modules/@typescript-eslint node_modules/eslint


# ── Stage 2: Production ─────────────────────────────────────────────────────────
FROM node:20-alpine AS production

WORKDIR /app

# Copy built server
COPY --from=builder /app/server/dist ./dist
COPY --from=builder /app/server/node_modules ./node_modules
COPY --from=builder /app/server/package.json ./package.json

# Copy built client into the location server will serve as static files
COPY --from=builder /app/client/dist ./public

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["node", "dist/server/src/index.js"]
