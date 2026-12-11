FROM node:22-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY angular.json tsconfig.json ./
COPY src ./src
COPY scripts ./scripts
COPY vercel.json ./
RUN npm run build
FROM node:22-alpine
WORKDIR /app
COPY server/package.json ./
RUN npm install --omit=dev
COPY server/index.js ./
COPY --from=build /app/dist/tracker/browser ./public
USER node
EXPOSE 8080
CMD ["node","index.js"]
