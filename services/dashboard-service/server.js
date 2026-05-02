const express = require('express');
const app = express();
// Menggunakan port 3001 untuk microservice ini agar tidak bentrok dengan port 3000 (Next.js)
const port = process.env.PORT || 3001; 

app.use(express.json());

// Endpoint dasar untuk mengecek apakah service ini berjalan
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'dashboard-service' });
});

// Endpoint contoh untuk dashboard
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    users: 150,
    active_services: 5,
    revenue: 12000
  });
});

app.listen(port, () => {
  console.log(`[dashboard-service] listening at http://localhost:${port}`);
});
