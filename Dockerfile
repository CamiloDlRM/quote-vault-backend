FROM node:18-alpine

WORKDIR /app

# Copiar package files
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar código
COPY . .

# Exponer puerto
EXPOSE 4000

# Variable de entorno por defecto
ENV PORT=4000
ENV NODE_ENV=production

# Ejecutar app
CMD ["node", "server.js"]
