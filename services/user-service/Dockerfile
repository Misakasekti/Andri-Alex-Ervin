FROM node:20-alpine

# Tentukan direktori kerja di dalam container
WORKDIR /app

# Salin file package.json dan install dependensi
COPY package*.json ./
RUN npm install

# Salin seluruh kode layanan
COPY . .

# Ekspos port 3002
EXPOSE 3002

# Perintah untuk menjalankan service
CMD ["npm", "start"]
