# Gunakan image resmi Node.js versi slim agar ringan
FROM node:20-slim

# Tentukan folder kerja di dalam kontainer
WORKDIR /app

# Salin package.json dan install library terlebih dahulu
COPY package.json ./
RUN npm install

# Salin semua kode ke dalam kontainer
COPY server.js ./

# Buka port 3000 agar bisa diakses dari luar kontainer
EXPOSE 3000

# Perintah untuk menjalankan aplikasi
CMD ["npm", "start"]
