# Static site served by Nginx
FROM nginx:1.25-alpine

# Set working directory
WORKDIR /usr/share/nginx/html

# Remove default nginx assets
RUN rm -rf ./*

# Copy project files
COPY . /usr/share/nginx/html

# Expose HTTP port
EXPOSE 80

# Healthcheck to ensure nginx is serving content
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1 || exit 1

# Use default nginx entrypoint/cmd

