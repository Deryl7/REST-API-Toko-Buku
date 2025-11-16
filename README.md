# REST API Toko Buku

REST API lengkap untuk mengelola koleksi buku di toko buku.

## Fitur

- ✅ CRUD Lengkap (GET, POST, GET by ID, PUT, DELETE)
- ✅ Express Router (routes terpisah di `routes/bookRoutes.js`)
- ✅ Middleware Logging Kustom (mencatat timestamp, method, URL)
- ✅ Middleware Validasi (validasi title dan author untuk POST)
- ✅ Error Handling (middleware 4 argumen untuk error 500)
- ✅ File Statis (folder `/images` untuk sampul buku)

## Instalasi

```bash
npm install
```

## Menjalankan Server

```bash
node app.js
```

Server akan berjalan di `http://localhost:3000`

## Struktur Proyek

```
bookstore-api/
├── app.js                      # File utama aplikasi
├── package.json
├── routes/
│   └── bookRoutes.js           # Routes untuk /books
├── middleware/
│   ├── logging.js              # Middleware logging kustom
│   ├── validateBook.js         # Middleware validasi
│   └── errorHandler.js         # Middleware error handling
├── images/                     # Folder untuk file statis (sampul buku)
└── README.md
```

## API Endpoints

### 1. GET /books
Mendapatkan semua buku.

**Response:**
```json
{
    "success": true,
    "count": 3,
    "data": [
        {
            "id": 1,
            "title": "Laskar Pelangi",
            "author": "Andrea Hirata",
            "year": 2005,
            "isbn": "978-979-1227-93-2"
        }
    ]
}
```

### 2. GET /books/:id
Mendapatkan buku berdasarkan ID.

**Response (Success):**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Laskar Pelangi",
        "author": "Andrea Hirata",
        "year": 2005,
        "isbn": "978-979-1227-93-2"
    }
}
```

**Response (Not Found - 404):**
```json
{
    "success": false,
    "message": "Buku dengan ID 999 tidak ditemukan"
}
```

### 3. POST /books
Menambahkan buku baru.

**Request Body:**
```json
{
    "title": "Judul Buku",
    "author": "Nama Penulis",
    "year": 2024,
    "isbn": "978-xxx-xxx"
}
```

**Response (Success - 201):**
```json
{
    "success": true,
    "message": "Buku berhasil ditambahkan",
    "data": {
        "id": 4,
        "title": "Judul Buku",
        "author": "Nama Penulis",
        "year": 2024,
        "isbn": "978-xxx-xxx"
    }
}
```

**Response (Validation Error - 400):**
```json
{
    "error": "Validasi gagal",
    "message": "Field title dan author wajib diisi"
}
```

### 4. PUT /books/:id
Mengupdate buku berdasarkan ID.

**Request Body (partial update):**
```json
{
    "title": "Judul Baru",
    "year": 2025
}
```

**Response (Success):**
```json
{
    "success": true,
    "message": "Buku berhasil diupdate",
    "data": {
        "id": 1,
        "title": "Judul Baru",
        "author": "Andrea Hirata",
        "year": 2025,
        "isbn": "978-979-1227-93-2"
    }
}
```

### 5. DELETE /books/:id
Menghapus buku berdasarkan ID.

**Response (Success):**
```json
{
    "success": true,
    "message": "Buku berhasil dihapus",
    "data": {
        "id": 1,
        "title": "Laskar Pelangi",
        "author": "Andrea Hirata",
        "year": 2005,
        "isbn": "978-979-1227-93-2"
    }
}
```

## Middleware

### 1. Logging Middleware
Mencatat setiap request ke console dengan format:
```
[1678886400] GET /books
[1678886401] POST /books
```

### 2. Validasi Middleware
Memvalidasi request body untuk POST /books:
- Field `title` wajib ada dan berupa string tidak kosong
- Field `author` wajib ada dan berupa string tidak kosong
- Mengembalikan status 400 jika validasi gagal

### 3. Error Handler Middleware
Menangkap semua error dan mengembalikan response JSON dengan status 500.

## File Statis

Folder `/images` dapat digunakan untuk menyimpan sampul buku. Akses melalui:
```
http://localhost:3000/images/nama-file.jpg
```

## Testing dengan Postman

Import collection Postman atau gunakan request berikut:

1. **GET All Books:** `GET http://localhost:3000/books`
2. **GET Book by ID:** `GET http://localhost:3000/books/1`
3. **POST New Book:** `POST http://localhost:3000/books` dengan body JSON
4. **PUT Update Book:** `PUT http://localhost:3000/books/1` dengan body JSON
5. **DELETE Book:** `DELETE http://localhost:3000/books/1`
