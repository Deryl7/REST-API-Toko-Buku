const express = require('express');
const router = express.Router();
const validateBook = require('../middleware/validateBook');

// Database sederhana (in-memory)
let books = [
    {
        id: 1,
        title: 'Laskar Pelangi',
        author: 'Andrea Hirata',
        year: 2005,
        isbn: '978-979-1227-93-2'
    },
    {
        id: 2,
        title: 'Bumi Manusia',
        author: 'Pramoedya Ananta Toer',
        year: 1980,
        isbn: '978-979-1227-60-4'
    },
    {
        id: 3,
        title: 'Filosofi Teras',
        author: 'Henry Manampiring',
        year: 2018,
        isbn: '978-602-291-485-7'
    }
];

let nextId = 4;

// GET - Mendapatkan semua buku
router.get('/', (req, res) => {
    res.json({
        success: true,
        count: books.length,
        data: books
    });
});

// GET - Mendapatkan buku berdasarkan ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);
    
    if (!book) {
        return res.status(404).json({
            success: false,
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }
    
    res.json({
        success: true,
        data: book
    });
});

// POST - Menambahkan buku baru (dengan middleware validasi)
router.post('/', validateBook, (req, res) => {
    const { title, author, year, isbn } = req.body;
    
    const newBook = {
        id: nextId++,
        title: title.trim(),
        author: author.trim(),
        year: year || null,
        isbn: isbn || null
    };
    
    books.push(newBook);
    
    res.status(201).json({
        success: true,
        message: 'Buku berhasil ditambahkan',
        data: newBook
    });
});

// PUT - Mengupdate buku berdasarkan ID
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }
    
    const { title, author, year, isbn } = req.body;
    
    // Update hanya field yang diberikan
    if (title !== undefined) books[bookIndex].title = title.trim();
    if (author !== undefined) books[bookIndex].author = author.trim();
    if (year !== undefined) books[bookIndex].year = year;
    if (isbn !== undefined) books[bookIndex].isbn = isbn;
    
    res.json({
        success: true,
        message: 'Buku berhasil diupdate',
        data: books[bookIndex]
    });
});

// DELETE - Menghapus buku berdasarkan ID
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);
    
    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Buku dengan ID ${id} tidak ditemukan`
        });
    }
    
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    res.json({
        success: true,
        message: 'Buku berhasil dihapus',
        data: deletedBook
    });
});

module.exports = router;
