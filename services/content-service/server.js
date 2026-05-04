const express = require('express');
const app = express();

// Menggunakan port 3003 untuk microservice ini agar tidak bentrok dengan port lainnya
const port = process.env.PORT || 3003; 

app.use(express.json());

// Dummy database di memori untuk keperluan demonstrasi
let contents = [
  { id: 1, title: 'Artikel Pertama', body: 'Ini adalah isi artikel pertama.', status: 'published', author_id: 1 },
  { id: 2, title: 'Draft Artikel Kedua', body: 'Ini adalah draft.', status: 'draft', author_id: 1 }
];

// Endpoint dasar untuk mengecek apakah service ini berjalan
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'content-service' });
});

// GET: Mengambil semua konten
app.get('/api/contents', (req, res) => {
  res.json(contents);
});

// GET: Mengambil satu konten berdasarkan ID
app.get('/api/contents/:id', (req, res) => {
  const content = contents.find(c => c.id === parseInt(req.params.id));
  if (!content) return res.status(404).json({ message: 'Konten tidak ditemukan' });
  res.json(content);
});

// POST: Membuat konten baru
app.post('/api/contents', (req, res) => {
  const newContent = {
    id: contents.length ? contents[contents.length - 1].id + 1 : 1,
    title: req.body.title || 'Judul Baru',
    body: req.body.body || '',
    status: req.body.status || 'draft',
    author_id: req.body.author_id || null
  };
  contents.push(newContent);
  res.status(201).json(newContent);
});

// PUT: Mengedit konten
app.put('/api/contents/:id', (req, res) => {
  const content = contents.find(c => c.id === parseInt(req.params.id));
  if (!content) return res.status(404).json({ message: 'Konten tidak ditemukan' });
  
  content.title = req.body.title || content.title;
  content.body = req.body.body || content.body;
  content.status = req.body.status || content.status;
  
  res.json(content);
});

// DELETE: Menghapus konten
app.delete('/api/contents/:id', (req, res) => {
  const initialLength = contents.length;
  contents = contents.filter(c => c.id !== parseInt(req.params.id));
  if (contents.length === initialLength) return res.status(404).json({ message: 'Konten tidak ditemukan' });
  
  res.json({ message: 'Konten berhasil dihapus' });
});

app.listen(port, () => {
  console.log(`[content-service] listening at http://localhost:${port}`);
});
