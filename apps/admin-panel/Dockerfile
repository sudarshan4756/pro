FROM node:18-alpine AS base
RUN npm install -g pnpm

WORKDIR /app

# Copy root configurations
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages/config ./packages/config
COPY packages/shared ./packages/shared
COPY packages/ui ./packages/ui
COPY apps/admin-panel ./apps/admin-panel

# Install and build UI library
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @forge/shared build
RUN pnpm --filter @forge/ui build
RUN pnpm --filter admin-panel build

EXPOSE 3001
CMD ["pnpm", "--filter", "admin-panel", "start"]
