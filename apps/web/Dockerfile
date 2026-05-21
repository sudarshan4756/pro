FROM node:18-alpine AS base
RUN npm install -g pnpm

WORKDIR /app

# Copy root configurations
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages/config ./packages/config
COPY packages/shared ./packages/shared
COPY packages/ui ./packages/ui
COPY apps/web ./apps/web

# Install and build UI library
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @forge/shared build
RUN pnpm --filter @forge/ui build
RUN pnpm --filter web-client build

EXPOSE 3000
CMD ["pnpm", "--filter", "web-client", "start"]
