const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');
const loggingMiddleware = require('./middleware/logging');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Middleware logging kustom
app.use(loggingMiddleware);

// File statis untuk sampul buku
app.use('/images', express.static(path.join(__dirname, 'images')));

// Routes untuk buku
app.use('/books', bookRoutes);

// Route utama
app.get('/', (req, res) => {
    res.json({
        message: 'Selamat datang di REST API Toko Buku',
        endpoints: {
            'GET /books': 'Mendapatkan semua buku',
            'GET /books/:id': 'Mendapatkan buku berdasarkan ID',
            'POST /books': 'Menambahkan buku baru',
            'PUT /books/:id': 'Mengupdate buku berdasarkan ID',
            'DELETE /books/:id': 'Menghapus buku berdasarkan ID'
        }
    });
});

// Middleware error handling (harus di akhir)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

module.exports = app;
