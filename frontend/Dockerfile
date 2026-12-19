# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Instala dependências
COPY package*.json ./
RUN npm ci

# Copia o código
COPY . .
COPY vite.config.ts .
COPY tailwind.config.js .
COPY tsconfig.json .

# Build da aplicação
RUN npm run build

# Production server
FROM node:18-alpine

WORKDIR /app

# Instala dependências da build
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./

# Configurações de produção
ENV NODE_ENV=production
ENV PORT=80

EXPOSE 80

CMD ["node", "dist/main.js"]