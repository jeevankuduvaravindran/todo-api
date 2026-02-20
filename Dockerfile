FROM node:22-alpine AS base
WORKDIR /usr/src/app
COPY package*.json ./

FROM base AS deps
RUN npm ci

FROM deps AS test
ENV NODE_ENV=test
COPY . .
CMD ["npm", "test"]

FROM deps AS production
ENV NODE_ENV=production
RUN npm prune --omit=dev
COPY src ./src
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/health').then(r=>r.ok?process.exit(0):process.exit(1)).catch(()=>process.exit(1))"
USER node
CMD ["node", "src/server.js"]
