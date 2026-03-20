FROM node:20-slim AS base
WORKDIR /app

COPY package*.json ./

# ===============================
# Stage DEV
# ===============================
FROM base AS dev
RUN apt-get update -y && apt-get install -y openssl
COPY . .
EXPOSE 4000
CMD ["npm", "run", "dev"]

# ===============================
# Stage PROD
# ===============================
FROM base AS prod
RUN apt-get update -y && apt-get install -y openssl
COPY . .
RUN npm run build
EXPOSE 4000
CMD ["node", "dist/app.js"]
