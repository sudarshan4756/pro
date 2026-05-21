FROM node:18-alpine
RUN npm install -g pnpm

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages/shared ./packages/shared
COPY apps/deployment-engine ./apps/deployment-engine

RUN pnpm install --frozen-lockfile
RUN pnpm --filter @forge/shared build
RUN pnpm --filter deployment-engine build

EXPOSE 8090
CMD ["pnpm", "--filter", "deployment-engine", "start"]
