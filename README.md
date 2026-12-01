# Koperasi Makol — Makol Maju Bersama (Koperasi Produsen)

Frontend website resmi **Koperasi Makol (Makol Maju Bersama — Koperasi Produsen)** yang dibangun menggunakan **React 18 + Vite + TypeScript + Tailwind CSS**. Aplikasi mengintegrasikan layanan e-commerce hasil bumi pertanian (kelapa, jagung, olahan turunan) dan layanan penyewaan alat mesin pertanian modern (alsintan) dengan backend REST API sesuai spesifikasi OpenAPI 3.0.3.

---

## 🌾 Identitas Visual & Design System

Tema Desain: **Modern Agriculture Corporate**

- **Primary Green (`#174D2B`)**: Merepresentasikan kesuburan pertanian, pertumbuhan, dan ekosistem koperasi yang kuat.
- **Primary Red (`#C8102E`)**: Warna identitas dan aksen dari logo resmi Makol Maju Bersama.
- **Background (`#F7F8F5`)**: Nuansa bersih dan natural khas agrikultur modern.
- **Card & Surface (`#FFFFFF`)**: Card modern dengan border halus dan elevasi bayangan ringan.
- **Tipografi**: Menggunakan font **Plus Jakarta Sans** untuk keterbacaan tinggi dan kesan korporasi terpercaya.

---

## 🛠 Tech Stack

- **Framework**: React 18 + Vite + TypeScript (Strict Type Safety)
- **Styling**: Tailwind CSS + PostCSS + Autoprefixer
- **Routing**: React Router DOM v6
- **Server State & Data Fetching**: Axios Instance + TanStack Query v5
- **Client State**: Zustand (Auth, Cart, UI Notifications)
- **Form Management & Validation**: React Hook Form + Zod (`@hookform/resolvers/zod`)
- **Icons**: Lucide React
- **Data Visualization**: Recharts (Grafik Penjualan 7 Hari & Grafik Pendapatan Sewa)
- **Payment Gateway**: Integrasi Midtrans Snap JS & Direct API Fallback

---

## 📁 Struktur Direktori

```text
src/
├── assets/                  # Logo resmi Koperasi Makol dan aset grafis
├── components/
│   ├── common/              # Button, Input, Select, Badge, Card, Modal, Dialog, Spinner, Skeletons
│   ├── layout/              # Navbar publik/buyer, Footer, Sidebar, DashboardLayout
│   ├── marketplace/         # ProductCard, RentalCard, CartItemRow, OrderStatusBadge
│   └── dashboard/           # StatCard, SalesChart, RentalChart
├── pages/
│   ├── public/              # Beranda, Tentang Kami, Katalog Produk, Detail Produk,
│   │                        # Katalog Sewa, Detail Sewa, Kontak, 404
│   ├── auth/                # Login, Register Anggota (Khusus BUYER)
│   ├── buyer/               # Keranjang Belanja, Checkout, Riwayat Pesanan, Detail Pesanan, Profil
│   ├── seller/              # Dashboard Seller, Manajemen Produk, CRUD Produk,
│   │                        # Manajemen Sewa, CRUD Alat Mesin, Monitoring Pesanan
│   └── superadmin/          # Dashboard Admin, Manajemen Anggota & Role, Supervisi Produk,
│                            # Supervisi Alat Sewa, Monitoring Pesanan Seluruh Platform
├── services/                # api.ts (Axios + Refresh Token), auth, product, rental, cart, order,
│                            # payment (Midtrans), dashboard, admin
├── stores/                  # authStore (Zustand), cartStore (Zustand), notificationStore (Toasts)
├── types/                   # Definisi interface TypeScript berdasarkan OpenAPI
├── utils/                   # Format Rupiah (IDR), Tanggal Indonesia, Helper Error, Storage, Classnames
├── routes/                  # AppRoutes.tsx, ProtectedRoute.tsx (Role-based access)
├── index.css                # Tailwind directives & kustomisasi scrollbar
├── App.tsx                  # Root wrapper (QueryClient, Auth Initializer, Router)
└── main.tsx                 # Entrypoint
```

---

## 🚀 Panduan Instalasi dan Menjalankan Proyek

### 1. Prasyarat
- **Node.js**: v18.x atau v20.x atau v22.x
- **NPM**: v9.x ke atas

### 2. Kloning & Masuk ke Folder Proyek
```bash
cd koprasi_makol
```

### 3. Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env`:
```bash
copy .env.example .env
```
Isi konfigurasi di dalam file `.env`:
```env
# URL Base Backend API (Wajib)
VITE_API_BASE_URL=http://localhost:8000

# Client Key Midtrans Sandbox (Opsional)
VITE_MIDTRANS_CLIENT_KEY=SB-Mid-client-placeholder
VITE_MIDTRANS_SNAP_URL=https://app.sandbox.midtrans.com/snap/snap.js
```

### 4. Instalasi Dependensi
```bash
npm install
```

### 5. Menjalankan Server Development
```bash
npm run dev
```
Buka browser di: `http://localhost:3000`

### 6. Build untuk Produksi
```bash
npm run build
```
Hasil kompilasi file produksi siap deploy berada di folder `dist/`.

Untuk melihat preview hasil build produksi:
```bash
npm run preview
```

---

## 📋 Pemetaan Endpoint API & Integrasi Backend

| Kategori | Method | Endpoint | Penggunaan Frontend | Akses Role |
| :--- | :---: | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Pendaftaran akun anggota baru (Role dikunci BUYER) | Publik |
| **Auth** | `POST` | `/api/auth/login` | Masuk ke akun & mendapatkan token JWT | Publik |
| **Auth** | `POST` | `/api/auth/refresh` | Refresh access token otomatis melalui Axios Interceptor | Authenticated |
| **Auth** | `GET` | `/api/auth/me` | Mengambil data sesi profil pengguna saat ini | Authenticated |
| **Products** | `GET` | `/api/ecommerce/products` | Katalog produk, pencarian, filter kategori, pagination | Publik / All |
| **Products** | `GET` | `/api/ecommerce/products/{id}` | Halaman rincian detail produk komoditas | Publik / All |
| **Products** | `POST` | `/api/ecommerce/products` | Tambah komoditas baru dari produsen | SELLER, SUPERADMIN |
| **Products** | `PUT` | `/api/ecommerce/products/{id}` | Edit komoditas produk milik produsen | SELLER, SUPERADMIN |
| **Products** | `DELETE` | `/api/ecommerce/products/{id}` | Hapus komoditas produk milik produsen | SELLER, SUPERADMIN |
| **Rental** | `GET` | `/api/rental/items` | Katalog alat mesin pertanian siap sewa | Publik / All |
| **Rental** | `GET` | `/api/rental/items/{id}` | Detail spesifikasi dan pemilihan tarif sewa | Publik / All |
| **Rental** | `POST` | `/api/rental/items` | Tambah alat mesin pertanian siap sewa | SELLER, SUPERADMIN |
| **Rental** | `PUT` | `/api/rental/items/{id}` | Perbarui data dan ketersediaan unit alat sewa | SELLER, SUPERADMIN |
| **Rental** | `DELETE` | `/api/rental/items/{id}` | Hapus alat mesin pertanian dari daftar sewa | SELLER, SUPERADMIN |
| **Cart** | `GET` | `/api/ecommerce/cart` | Mengambil data keranjang belanja dan sewa aktif | BUYER, SUPERADMIN |
| **Cart** | `POST` | `/api/ecommerce/cart/items` | Tambah produk atau rental alat ke keranjang | BUYER, SUPERADMIN |
| **Cart** | `PUT` | `/api/ecommerce/cart/items/{productId}` | Update kuantitas item keranjang | BUYER, SUPERADMIN |
| **Cart** | `DELETE` | `/api/ecommerce/cart/items/{productId}` | Hapus salah satu item dari keranjang | BUYER, SUPERADMIN |
| **Cart** | `DELETE` | `/api/ecommerce/cart` | Kosongkan seluruh isi keranjang belanja | BUYER, SUPERADMIN |
| **Orders** | `POST` | `/api/ecommerce/orders` | Checkout dari keranjang menjadi pesanan pending | BUYER, SUPERADMIN |
| **Orders** | `GET` | `/api/ecommerce/orders` | Riwayat pesanan anggota pembeli | BUYER, SUPERADMIN |
| **Orders** | `GET` | `/api/ecommerce/orders/{id}` | Detail pesanan, status, dan tagihan | BUYER, SUPERADMIN |
| **Orders** | `POST` | `/api/ecommerce/orders/{id}/pay` | Simulasi pembayaran pesanan (success / failure) | BUYER, SUPERADMIN |
| **Payments** | `POST` | `/api/payments/midtrans/create` | Mendapatkan Snap token dan URL pembayaran Midtrans | BUYER |
| **Dashboard**| `GET` | `/api/dashboard/seller` | Statistik omset penjualan, sewa, grafik 7 hari | SELLER, SUPERADMIN |
| **Admin** | `GET` | `/api/admin/users` | Daftar seluruh pengguna terdaftar di platform | SUPERADMIN |
| **Admin** | `GET` | `/api/admin/users/{id}` | Rincian data anggota pengguna | SUPERADMIN |
| **Admin** | `PUT` | `/api/admin/users/{id}` | Update peran (BUYER ➔ SELLER) & aktivasi akun | SUPERADMIN |
| **Admin** | `DELETE` | `/api/admin/users/{id}` | Nonaktifkan / suspend akun anggota | SUPERADMIN |
| **Admin** | `GET` | `/api/admin/orders` | Monitoring seluruh transaksi pesanan platform | SUPERADMIN |
| **Admin** | `PUT` | `/api/admin/orders/{id}/status` | Pembaruan status pesanan (pending, paid, failed) | SUPERADMIN |
| **Admin** | `DELETE` | `/api/admin/products/{id}` | Hapus produk apa pun yang melanggar aturan | SUPERADMIN |

---

## 🔒 Aturan Hak Akses & Alur Pengguna

1. **Publik (Tanpa Login)**:
   - Mengakses Landing Page, Profil Tentang Kami, Katalog Produk, Katalog Sewa Alat, dan Halaman Kontak.
   - Pendaftaran anggota publik hanya dapat mendaftar dengan peran **BUYER**.
2. **BUYER (Anggota Pembeli)**:
   - Pengalaman belanja ala modern marketplace (keranjang, checkout, riwayat belanja, pembayaran online Midtrans).
   - Tidak melihat dashboard administrasi yang membingungkan.
3. **SELLER (Anggota Produsen)**:
   - Memiliki dashboard khusus di `/seller` untuk melihat statistik omset penjualan, CRUD katalog produk panen, dan CRUD alat mesin sewa.
   - Peran SELLER diberikan secara terverifikasi oleh SUPERADMIN.
4. **SUPERADMIN (Pengurus Koperasi)**:
   - Memiliki akses ke Dashboard Superadmin di `/admin`.
   - Mengelola status peran anggota (termasuk upgrade BUYER menjadi SELLER), aktivasi/deaktivasi akun, monitoring seluruh pesanan masuk, pembaruan status pembayaran, serta moderasi produk.
