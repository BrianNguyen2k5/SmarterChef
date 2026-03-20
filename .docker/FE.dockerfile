FROM node:20-slim AS base
WORKDIR /app

COPY package*.json ./

# ===============================
# Stage DEV
# ===============================
FROM base AS dev

COPY public public
COPY src src
COPY package.json package.json
COPY eslint.config.mjs eslint.config.mjs
COPY next.config.ts next.config.ts

EXPOSE 3000
CMD ["npm", "run", "dev"]

# ===============================
# Stage PROD
# ===============================
FROM base AS prod

COPY public public
COPY src src
COPY package.json package.json
COPY eslint.config.mjs eslint.config.mjs
COPY next.config.ts next.config.ts

RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]