FROM node:26-alpine AS builder
WORKDIR /app
ENV ASTRO_TELEMETRY_DISABLED=1
# Node >= 25 no longer bundles corepack.
RUN npm install -g corepack@0.36.0 \
    && corepack enable pnpm
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .
ARG APP_VERSION
ARG BUILD_DATE
ARG GIT_SHA
ENV APP_VERSION=$APP_VERSION \
    BUILD_DATE=$BUILD_DATE \
    GIT_SHA=$GIT_SHA
RUN pnpm run build

FROM caddy:2-alpine

LABEL org.opencontainers.image.title="portfolio" \
      org.opencontainers.image.description="Adrien Guesnel, static portfolio" \
      org.opencontainers.image.source="https://github.com/adrienguesnel/portfolio"

# The binary ships with cap_net_bind_service, which makes it fail to start under a pod that drops
# all capabilities. Port 3000 does not need it.
RUN setcap -r /usr/bin/caddy

COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=builder /app/dist /srv

USER 1001

EXPOSE 3000
