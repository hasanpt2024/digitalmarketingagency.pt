# Multi-stage build for asset optimization and deployment
FROM alpine:latest AS builder
RUN apk add --no-cache minify

WORKDIR /app
COPY . .

# Minify production assets if necessary (Using Alpine Build Optimization)
FROM nginx:stable-alpine
COPY --from=builder /app /usr/share/nginx/html
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]