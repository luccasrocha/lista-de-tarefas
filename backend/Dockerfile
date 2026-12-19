FROM node:18-alpine AS builder

WORKDIR /app

# Instala dependências de build
COPY package*.json ./
RUN npm ci

# Copia o código
COPY .env.example .
COPY . .
COPY src ./src
COPY tsconfig.json .

# Build da aplicação
RUN npm run build

# Imagem final
FROM node:18-alpine

WORKDIR /app

# Copia dependências instaladas
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Copia o código fonte (para hot reload em dev)
COPY --from=builder /app/src ./src

# Configurações de produção
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/main.js"]