FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci || npm install; else npm install; fi

COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3025
ENV BOOKS_DATA_DIR=/book

RUN apk add --no-cache su-exec

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public
COPY --from=builder /app/server ./server
COPY --from=builder /app/server.ts ./server.ts

RUN mkdir -p /book/files && chown -R node:node /app /book
VOLUME ["/book"]

EXPOSE 3025

ENTRYPOINT ["sh", "-c", "mkdir -p /book/files && chown -R node:node /book 2>/dev/null || true; exec su-exec node ./node_modules/.bin/tsx server.ts"]

