# 🏠 Kos Hunter Backend — NestJS Edition
**UKK RPL SMK Telkom Malang 2025/2026**
**Stack: NestJS + Prisma + MySQL + DTO (class-validator)**

---

## 📧 Akun Default
| Role    | Email                    | Password  |
|---------|--------------------------|-----------|
| Owner   | owner@koshunter.com      | password  |
| Society | society@koshunter.com    | password  |

---

## 📁 Struktur Folder

```
src/
├── main.ts                        ← Entry point
├── app.module.ts                  ← Root module
│
├── prisma/
│   ├── prisma.service.ts          ← Koneksi Prisma
│   └── prisma.module.ts           ← Global module
│
├── auth/
│   ├── dto/auth.dto.ts            ← RegisterDto, LoginDto, dll
│   ├── guards/
│   │   ├── jwt-auth.guard.ts      ← Guard JWT
│   │   └── roles.guard.ts         ← Guard Role (owner/society)
│   ├── decorators/
│   │   ├── roles.decorator.ts     ← @Roles('owner')
│   │   └── get-user.decorator.ts  ← @GetUser()
│   ├── jwt.strategy.ts
│   ├── auth.service.ts
│   ├── auth.controller.ts
│   └── auth.module.ts
│
├── kos/
│   ├── dto/kos.dto.ts             ← CreateKosDto, UpdateKosDto, FilterKosDto
│   ├── kos.service.ts
│   ├── kos.controller.ts
│   └── kos.module.ts
│
├── fasilitas/
│   ├── dto/fasilitas.dto.ts
│   ├── fasilitas.service.ts
│   ├── fasilitas.controller.ts
│   └── fasilitas.module.ts
│
├── review/
│   ├── dto/review.dto.ts
│   ├── review.service.ts
│   ├── review.controller.ts
│   └── review.module.ts
│
└── book/
    ├── dto/book.dto.ts
    ├── book.service.ts
    ├── book.controller.ts
    └── book.module.ts
```

---

## 🔗 Semua Endpoint

### AUTH
```
POST /api/auth/register           Daftar society
POST /api/auth/register-owner     Daftar owner
POST /api/auth/login              Login
GET  /api/auth/profile            Profil saya [Auth]
PUT  /api/auth/profile            Update profil [Auth]
PUT  /api/auth/change-password    Ganti password [Auth]
```

### KOS
```
GET    /api/kos                   Semua kos
GET    /api/kos?gender=female     Filter gender
GET    /api/kos?search=melati     Cari kos
GET    /api/kos/owner/my-kos      Kos milik owner [Owner]
GET    /api/kos/:id               Detail kos
POST   /api/kos                   Tambah kos [Owner] (form-data)
PUT    /api/kos/:id               Update kos [Owner]
DELETE /api/kos/:id               Hapus kos [Owner]
DELETE /api/kos/image/:imageId    Hapus gambar [Owner]
```

### FASILITAS
```
GET    /api/fasilities/:kosId           Lihat fasilitas
POST   /api/fasilities/:kosId           Tambah [Owner]
PUT    /api/fasilities/replace/:kosId   Ganti semua [Owner]
PUT    /api/fasilities/:id              Update 1 [Owner]
DELETE /api/fasilities/:id              Hapus 1 [Owner]
```

### REVIEWS
```
GET    /api/reviews/owner/all          Semua review kos saya [Owner]
PUT    /api/reviews/reply/:reviewId    Balas review [Owner]
GET    /api/reviews/:kosId             Lihat komentar (public)
POST   /api/reviews/:kosId             Tambah komentar [Society]
DELETE /api/reviews/:reviewId          Hapus komentar sendiri [Society]
```

### BOOKING
```
GET  /api/books/owner/all              Semua booking [Owner]
GET  /api/books/owner/history          Histori transaksi [Owner]
GET  /api/books/my/bookings            Riwayat booking saya [Society]
GET  /api/books/detail/:bookId         Detail / cetak nota [Society]
POST /api/books/:kosId                 Buat booking [Society]
PUT  /api/books/:bookId/cancel         Batalkan booking [Society]
PUT  /api/books/:bookId/status         Terima/tolak [Owner]
```

---

## ✅ DTO yang Dipakai

| DTO | Field | Validasi |
|-----|-------|----------|
| `RegisterSocietyDto` | name, email, password, phone? | required, email, minLength(6) |
| `LoginDto` | email, password | required, email |
| `UpdateProfileDto` | name?, phone? | optional |
| `ChangePasswordDto` | old_password, new_password | required, minLength(6) |
| `CreateKosDto` | name, address, price_per_month, gender, description?, fasilities? | required, enum, min(1) |
| `UpdateKosDto` | semua optional | enum, number |
| `FilterKosDto` | gender?, search? | optional, enum |
| `AddFasilitasDto` | fasility | required |
| `UpdateFasilitasDto` | fasility | required, string |
| `ReplaceFasilitasDto` | fasilities[] | array of string |
| `CreateReviewDto` | comment | required, minLength(3) |
| `ReplyReviewDto` | reply | required |
| `CreateBookDto` | start_date, end_date, note? | required, IsDateString |
| `UpdateBookStatusDto` | status | enum(accept\|reject) |
| `FilterBookDto` | status?, tanggal?, kos_id? | optional, enum |
| `HistoryBookDto` | bulan?, tanggal_awal?, tanggal_akhir? | optional, IsDateString |

---