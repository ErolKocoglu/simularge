const express = require('express');
const cors = require('cors');
const { PORT } = require('./config/config');

// Route dosyaları
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const chartRoutes = require('./routes/chartRoutes');

// Express uygulamasını oluştur
const app = express();

// ----- Middleware'ler -----
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ----- Route'lar -----
app.use('/api', authRoutes);       // POST /api/login
app.use('/api/users', userRoutes); // GET/POST/PUT/DELETE /api/users
app.use('/api', chartRoutes);      // GET /api/chart-data

// Kök endpoint — API durumu
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Simularge Backend API çalışıyor.',
    endpoints: {
      login: 'POST /api/login',
      users: 'GET/POST/PUT/DELETE /api/users',
      chartData: 'GET /api/chart-data',
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Rota bulunamadı: ${req.method} ${req.originalUrl}`,
  });
});

// Global hata handler
app.use((err, req, res, _next) => {
  console.error('Sunucu hatası:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Sunucu hatası.',
  });
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`✅ Simularge Backend API http://localhost:${PORT} adresinde çalışıyor`);
  console.log(`📌 Ön tanımlı admin: { username: "admin", password: "admin123" }`);
});
