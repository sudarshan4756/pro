FROM node:18-alpine
RUN npm install -g pnpm

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY packages/shared ./packages/shared
COPY apps/mobile-builder ./apps/mobile-builder

RUN pnpm install --frozen-lockfile
RUN pnpm --filter @forge/shared build
RUN pnpm --filter mobile-builder build

EXPOSE 8080
CMD ["pnpm", "--filter", "mobile-builder", "start"]
