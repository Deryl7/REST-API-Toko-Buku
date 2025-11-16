#!/bin/bash

# Script untuk menguji semua endpoint REST API Toko Buku
# Jalankan: ./test_api.sh

BASE_URL="http://localhost:3000"

echo "========================================"
echo "  Testing REST API Toko Buku"
echo "========================================"
echo ""

# Test 1: GET - Root endpoint
echo "1. GET / - Root Endpoint"
echo "----------------------------------------"
curl -s $BASE_URL/ | jq .
echo ""

# Test 2: GET - Semua buku
echo "2. GET /books - Mendapatkan semua buku"
echo "----------------------------------------"
curl -s $BASE_URL/books | jq .
echo ""

# Test 3: GET - Buku by ID (Success)
echo "3. GET /books/1 - Mendapatkan buku ID 1"
echo "----------------------------------------"
curl -s $BASE_URL/books/1 | jq .
echo ""

# Test 4: GET - Buku by ID (Not Found)
echo "4. GET /books/999 - Buku tidak ditemukan"
echo "----------------------------------------"
curl -s $BASE_URL/books/999 | jq .
echo ""

# Test 5: POST - Tambah buku baru (Success)
echo "5. POST /books - Menambahkan buku baru"
echo "----------------------------------------"
curl -s -X POST $BASE_URL/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Atomic Habits",
    "author": "James Clear",
    "year": 2018,
    "isbn": "978-0735211292"
  }' | jq .
echo ""

# Test 6: POST - Validasi gagal (tanpa title)
echo "6. POST /books - Validasi gagal (tanpa title)"
echo "----------------------------------------"
curl -s -X POST $BASE_URL/books \
  -H "Content-Type: application/json" \
  -d '{
    "author": "James Clear"
  }' | jq .
echo ""

# Test 7: POST - Validasi gagal (title kosong)
echo "7. POST /books - Validasi gagal (title kosong)"
echo "----------------------------------------"
curl -s -X POST $BASE_URL/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "",
    "author": "James Clear"
  }' | jq .
echo ""

# Test 8: PUT - Update buku
echo "8. PUT /books/1 - Update buku ID 1"
echo "----------------------------------------"
curl -s -X PUT $BASE_URL/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Laskar Pelangi (Edisi Revisi)",
    "year": 2008
  }' | jq .
echo ""

# Test 9: GET - Verifikasi update
echo "9. GET /books - Verifikasi setelah update dan tambah"
echo "----------------------------------------"
curl -s $BASE_URL/books | jq .
echo ""

# Test 10: DELETE - Hapus buku
echo "10. DELETE /books/3 - Hapus buku ID 3"
echo "----------------------------------------"
curl -s -X DELETE $BASE_URL/books/3 | jq .
echo ""

# Test 11: GET - Verifikasi delete
echo "11. GET /books - Verifikasi setelah delete"
echo "----------------------------------------"
curl -s $BASE_URL/books | jq .
echo ""

echo "========================================"
echo "  Testing selesai!"
echo "========================================"
