# Build frontend with Node and serve via nginx
FROM node:18-alpine AS build
WORKDIR /app
COPY client/package*.json ./client/
# copy entire client directory
COPY client/ ./client/
WORKDIR /app/client
RUN npm ci --silent
RUN npm run build

# Production image
FROM nginx:stable-alpine
COPY --from=build /app/client/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
