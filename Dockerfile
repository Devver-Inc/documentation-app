# --- Build stage ---
FROM oven/bun:1-alpine AS builder
WORKDIR /app

# Install all deps (postinstall runs fumadocs-mdx, which needs source.config.ts)
COPY package.json bun.lock source.config.ts ./
RUN bun install --frozen-lockfile

# Build the app
COPY . .
RUN bun run build

# --- Runtime stage ---
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5173

# Bring in deps + built output + the Hono server
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY server.mjs ./

EXPOSE 5173

CMD ["node", "server.mjs"]
