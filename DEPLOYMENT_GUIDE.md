# Panduan Deployment QR Attendance System

## Deskripsi Sistem

Sistem Absensi QR Code ini adalah aplikasi web yang memungkinkan admin untuk melakukan scan QR code siswa untuk mencatat kehadiran. Sistem ini memiliki fitur:

- ✅ Scanner QR code berbasis web browser
- ✅ Validasi absensi 1 kali per hari per siswa
- ✅ Penyimpanan data lokal (localStorage)
- ✅ Export data ke format CSV
- ✅ Interface responsif untuk mobile dan desktop
- ✅ Modal notifikasi untuk feedback user

## Struktur File

```
qr-attendance-system/
├── index.html          # File utama aplikasi
├── styles.css          # Styling dan layout
├── script.js           # Logika aplikasi dan QR scanner
├── README.md           # Dokumentasi project
└── DEPLOYMENT_GUIDE.md # Panduan deployment ini
```

## Teknologi yang Digunakan

- **HTML5** - Struktur aplikasi
- **CSS3** - Styling dengan gradient dan animasi
- **JavaScript (ES6+)** - Logika aplikasi
- **html5-qrcode library** - Library untuk scanning QR code
- **LocalStorage** - Penyimpanan data lokal

## Format QR Code yang Didukung

Sistem mendukung beberapa format QR code:

1. **Format Nama** (Recommended): `Nama: FATIH`
2. **Format JSON**: `{"name": "FATIH"}` atau `{"nama": "FATIH"}`
3. **Format Simple**: `FATIH` (nama langsung)

## Cara Kerja Sistem

1. Admin membuka aplikasi web di browser
2. Klik tombol "Mulai Scanner" untuk mengaktifkan kamera
3. Arahkan kamera ke QR code siswa
4. Sistem akan memparse data QR code dan mencatat absensi
5. Jika siswa sudah absen hari itu, sistem akan menolak dan menampilkan pesan error
6. Data absensi tersimpan di localStorage browser
7. Admin dapat export data ke file CSV

## Opsi Deployment

### 1. GitHub Pages (Recommended)

GitHub Pages adalah pilihan terbaik untuk hosting gratis aplikasi static seperti ini.

**Langkah-langkah:**

1. **Buat Repository GitHub**
   ```bash
   # Di folder project
   git init
   git add .
   git commit -m "Initial commit: QR Attendance System"
   ```

2. **Push ke GitHub**
   - Buat repository baru di GitHub dengan nama `qr-attendance-system`
   - Push code ke repository:
   ```bash
   git remote add origin https://github.com/USERNAME/qr-attendance-system.git
   git branch -M main
   git push -u origin main
   ```

3. **Aktifkan GitHub Pages**
   - Masuk ke Settings repository
   - Scroll ke bagian "Pages"
   - Pilih source: "Deploy from a branch"
   - Pilih branch: "main"
   - Pilih folder: "/ (root)"
   - Klik Save

4. **Akses Aplikasi**
   - URL akan tersedia di: `https://USERNAME.github.io/qr-attendance-system/`
   - Tunggu beberapa menit untuk deployment selesai

### 2. Cloudflare Pages

Cloudflare Pages menawarkan hosting gratis dengan performa tinggi.

**Langkah-langkah:**

1. **Persiapan Repository**
   - Pastikan code sudah di GitHub repository

2. **Deploy ke Cloudflare Pages**
   - Login ke [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Pilih "Pages" dari sidebar
   - Klik "Create a project"
   - Pilih "Connect to Git"
   - Authorize Cloudflare untuk akses GitHub
   - Pilih repository `qr-attendance-system`

3. **Konfigurasi Build**
   - Project name: `qr-attendance-system`
   - Production branch: `main`
   - Build command: (kosongkan)
   - Build output directory: (kosongkan)
   - Klik "Save and Deploy"

4. **Akses Aplikasi**
   - URL akan tersedia di: `https://qr-attendance-system.pages.dev/`
   - Custom domain bisa ditambahkan jika diperlukan

### 3. Netlify

Netlify adalah alternatif lain untuk hosting static site.

**Langkah-langkah:**

1. **Drag & Drop Method**
   - Buka [Netlify](https://www.netlify.com/)
   - Login atau buat akun
   - Drag folder `qr-attendance-system` ke area deploy
   - Tunggu proses upload selesai

2. **Git Integration Method**
   - Klik "New site from Git"
   - Pilih GitHub dan authorize
   - Pilih repository `qr-attendance-system`
   - Build command: (kosongkan)
   - Publish directory: (kosongkan)
   - Klik "Deploy site"

3. **Akses Aplikasi**
   - URL akan tersedia di: `https://random-name.netlify.app/`
   - Custom domain bisa ditambahkan

## Konfigurasi untuk Production

### 1. HTTPS Requirement

Karena aplikasi menggunakan kamera, browser modern memerlukan HTTPS. Semua platform deployment yang disebutkan di atas sudah menyediakan HTTPS secara otomatis.

### 2. Camera Permissions

Pastikan untuk memberikan izin kamera saat browser meminta. Aplikasi tidak akan berfungsi tanpa akses kamera.

### 3. Browser Compatibility

Aplikasi telah ditest dan kompatibel dengan:
- ✅ Chrome (Android & Desktop)
- ✅ Safari (iOS & macOS)
- ✅ Firefox (Desktop)
- ✅ Edge (Desktop)

### 4. Mobile Optimization

Aplikasi sudah dioptimasi untuk mobile dengan:
- Responsive design
- Touch-friendly buttons
- Optimized QR scanner untuk mobile camera

## Testing Sebelum Deployment

Sebelum deploy, pastikan untuk test aplikasi secara lokal:

```bash
# Jalankan local server
cd qr-attendance-system
python -m http.server 8080

# Atau menggunakan Node.js
npx serve .

# Akses di browser: http://localhost:8080
```

Test checklist:
- ✅ QR scanner berfungsi dengan kamera
- ✅ Parse QR code format "Nama: FATIH" berhasil
- ✅ Validasi duplicate attendance berfungsi
- ✅ Export CSV berfungsi
- ✅ Responsive design di mobile
- ✅ Modal notifications muncul dengan benar

## Troubleshooting

### 1. Scanner Tidak Berfungsi

**Penyebab:**
- Browser tidak mendukung kamera API
- Tidak ada izin kamera
- Tidak menggunakan HTTPS

**Solusi:**
- Pastikan menggunakan HTTPS
- Berikan izin kamera di browser
- Gunakan browser modern (Chrome, Safari, Firefox)

### 2. QR Code Tidak Terbaca

**Penyebab:**
- Format QR code tidak sesuai
- QR code terlalu kecil atau buram
- Pencahayaan kurang

**Solusi:**
- Pastikan QR code berisi format: "Nama: FATIH"
- Gunakan QR code dengan ukuran minimal 2x2 cm
- Pastikan pencahayaan cukup

### 3. Data Hilang Setelah Refresh

**Penyebab:**
- Browser menghapus localStorage
- Mode incognito/private browsing

**Solusi:**
- Jangan gunakan mode incognito
- Export data secara berkala
- Pertimbangkan integrasi dengan database cloud

## Pengembangan Lanjutan

Untuk pengembangan lebih lanjut, pertimbangkan:

1. **Database Integration**
   - Firebase Firestore
   - Google Sheets API
   - Airtable API

2. **Authentication**
   - Login admin
   - Multiple admin accounts

3. **Advanced Features**
   - Bulk QR code generation
   - Attendance reports
   - Student management

4. **PWA (Progressive Web App)**
   - Offline functionality
   - Install ke home screen
   - Push notifications

## Support dan Maintenance

- Backup data secara berkala dengan export CSV
- Monitor browser compatibility untuk update
- Update library html5-qrcode jika ada versi baru
- Test aplikasi setelah browser update major

## Kontak

Untuk pertanyaan atau issue, silakan buat issue di GitHub repository atau hubungi developer.

