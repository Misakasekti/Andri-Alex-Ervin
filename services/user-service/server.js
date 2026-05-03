const express = require('express');
const app = express();
// Menggunakan port 3002 untuk microservice ini
const port = process.env.PORT || 3002; 

app.use(express.json());

// Endpoint dasar untuk mengecek apakah service ini berjalan
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'user-service' });
});

// Endpoint contoh untuk user
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'Andri', role: 'admin' },
    { id: 2, name: 'Alex', role: 'user' },
    { id: 3, name: 'Ervin', role: 'user' }
  ]);
});

app.listen(port, () => {
  console.log(`[user-service] listening at http://localhost:${port}`);
});
