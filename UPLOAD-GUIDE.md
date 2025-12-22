# Upload File Implementation Guide

## Overview

API sekarang mendukung upload foto pada saat create user (seller) dan update user.

## Requirements

Pastikan sudah install dependency `multer`:

```bash
npm install multer
```

## Fitur Upload

### 1. **Create User/Seller dengan Foto**

**Endpoint:** `POST /api/users`

**Request:**

- Method: POST
- Content-Type: multipart/form-data
- Headers: Authorization: Bearer {token}

**Form Data:**

```
- foto (file) - Gambar pengguna (JPG, PNG) - Max 5MB
- nama (text) - Nama user
- email (text) - Email user
- password (text) - Password user
- role (text) - Role user (Admin, User, Seller, dll)
- status (text) - Status user (Active, Inactive)
```

**Contoh cURL:**

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "foto=@/path/to/image.jpg" \
  -F "nama=John Doe" \
  -F "email=john@example.com" \
  -F "password=password123" \
  -F "role=Seller" \
  -F "status=Active"
```

### 2. **Update User dengan Foto**

**Endpoint:** `PUT /api/users/:id`

**Request:**

- Method: PUT
- Content-Type: multipart/form-data
- Headers: Authorization: Bearer {token}

**Form Data:** (Sama seperti create, semua opsional)

```
- foto (file) - Gambar pengguna (opsional)
- nama (text)
- email (text)
- password (text)
- role (text)
- status (text)
```

**Contoh cURL:**

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "foto=@/path/to/new-image.png" \
  -F "nama=Jane Doe" \
  -F "email=jane@example.com"
```

## Response Format

### Success (Create User)

```json
{
  "success": true,
  "message": "Pengguna (Seller) berhasil dibuat",
  "data": {
    "id": 1
  }
}
```

### Success (Update User)

```json
{
  "success": true,
  "message": "Pengguna berhasil diubah",
  "data": null
}
```

### Get User (untuk melihat foto yang tersimpan)

```json
{
  "success": true,
  "message": "Data pengguna berhasil diambil",
  "data": {
    "id": 1,
    "foto": "/uploads/1703340000000-123456789.jpg",
    "nama": "John Doe",
    "email": "john@example.com",
    "role": "Seller",
    "joined": "2024-12-22T10:00:00.000Z",
    "status": "Active"
  }
}
```

### Error - File tidak valid

```json
{
  "success": false,
  "message": "Hanya file gambar (JPG, PNG) yang diizinkan"
}
```

### Error - File terlalu besar

```json
{
  "success": false,
  "message": "File terlalu besar (Max 5MB)"
}
```

## File Storage

- **Upload Directory:** `/uploads` (relative to project root)
- **Akses URL:** `http://localhost:3000/uploads/{filename}`
- **Format Filename:** `{timestamp}-{randomNumber}.{extension}`
- **Contoh:** `/uploads/1703340000000-123456789.jpg`

## Validasi File

✅ **File yang diizinkan:**

- JPG/JPEG
- PNG

❌ **File yang tidak diizinkan:**

- PDF, DOC, TXT, dan format lainnya

📋 **Ukuran maksimal:** 5MB

## Notes

1. Jika update user tanpa upload foto baru, foto lama akan tetap dipertahankan
2. Foto disimpan di folder `/uploads` dan dapat diakses via HTTP
3. Semua request memerlukan token authentication
4. Admin role diperlukan untuk create dan update user
