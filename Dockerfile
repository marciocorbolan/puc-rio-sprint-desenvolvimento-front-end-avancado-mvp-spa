# ---------- Etapa 1: build da aplicação React com Node.js ----------
FROM node:22-bookworm-slim AS build

WORKDIR /app

# Instalar as dependências primeiro para aproveitar o cache de camadas
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Variáveis lidas pelo Vite no momento do build
ARG VITE_MODO_DADOS=mock
ARG VITE_API_URL=http://localhost:8000
ENV VITE_MODO_DADOS=$VITE_MODO_DADOS
ENV VITE_API_URL=$VITE_API_URL

# Copiar o código e gerar os arquivos estáticos em /app/dist
COPY . .
RUN npm run build

# ---------- Etapa 2: servir os arquivos estáticos com Nginx ----------
FROM nginx:alpine

# Configuração com fallback para as rotas da SPA
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

# Remover a página padrão do Nginx e copiar o build
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
