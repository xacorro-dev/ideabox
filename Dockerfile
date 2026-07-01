# 1. Usar una imagen oficial de Node.js como base
FROM node:20-alpine

# 2. Crear y definir el directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar los archivos de configuración de dependencias
COPY package*.json ./

# 4. Instalar las dependencias dentro del contenedor
RUN npm install

# 5. Copiar todo el resto del código del proyecto
COPY . .

# 6. Exponer el puerto en el que corre la app
EXPOSE 3000

# 7. Comando para arrancar la aplicación
CMD ["npm", "start"]