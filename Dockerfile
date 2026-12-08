# Portfolio as a small nginx container (see DEPLOY.md).
#   docker build -t zahra-portfolio .
#   docker run -d --name zahra-portfolio --restart unless-stopped -p 8080:80 zahra-portfolio
# The site address comes from src/content/site.ts (url).

# 1. Build the static site (out/)
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# 2. Serve it
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY deploy/portfolio-headers.conf /etc/nginx/snippets/portfolio-headers.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
