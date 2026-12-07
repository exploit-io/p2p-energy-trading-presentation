# Stage 1: Build the Vite + React presentation application
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies first for optimal Docker layer caching
# Optional mirror override: docker build --build-arg NPM_REGISTRY=https://... .
ARG NPM_REGISTRY=""
COPY package.json package-lock.json* ./
RUN if [ -n "$NPM_REGISTRY" ]; then npm config set registry "$NPM_REGISTRY"; fi \
 && npm install --no-audit --no-fund --legacy-peer-deps

# Copy application source and build static bundle
COPY . .
RUN npm run build

# Stage 2: Serve production assets via lightweight Nginx
FROM nginx:1.27-alpine AS runner

# Remove default Nginx site config and install SPA-aware config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled static site from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:80/ > /dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
