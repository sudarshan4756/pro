FROM node:18-alpine AS base
RUN npm install -g pnpm

WORKDIR /app

# Copy root configurations
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages/config ./packages/config
COPY packages/shared ./packages/shared
COPY apps/api ./apps/api

# Install and build UI library
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @forge/shared build
RUN pnpm --filter api-server build

EXPOSE 5000
CMD ["pnpm", "--filter", "api-server", "start"]
