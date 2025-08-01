# Manual Penggunaan QR Attendance System

## Daftar Isi

1. [Pengenalan Sistem](#pengenalan-sistem)
2. [Persiapan Awal](#persiapan-awal)
3. [Cara Menggunakan Scanner](#cara-menggunakan-scanner)
4. [Mengelola Data Absensi](#mengelola-data-absensi)
5. [Export Data](#export-data)
6. [Troubleshooting](#troubleshooting)
7. [Tips dan Best Practices](#tips-dan-best-practices)

## Pengenalan Sistem

QR Attendance System adalah aplikasi web yang memungkinkan admin untuk melakukan absensi siswa menggunakan QR code. Sistem ini dirancang untuk:

- **Kemudahan Penggunaan**: Interface sederhana dan intuitif
- **Akurasi Data**: Validasi otomatis untuk mencegah duplikasi absensi
- **Mobilitas**: Dapat digunakan di smartphone atau tablet
- **Keamanan Data**: Data tersimpan lokal di browser admin

### Fitur Utama

✅ **QR Scanner Real-time**: Scan QR code langsung menggunakan kamera  
✅ **Validasi Harian**: Siswa hanya bisa absen 1 kali per hari  
✅ **Log Absensi**: Melihat daftar siswa yang sudah absen hari ini  
✅ **Export Data**: Download data absensi dalam format CSV  
✅ **Responsive Design**: Berfungsi optimal di mobile dan desktop  

## Persiapan Awal

### 1. Akses Aplikasi

Buka browser dan akses URL aplikasi yang telah di-deploy:
- GitHub Pages: `https://username.github.io/qr-attendance-system/`
- Cloudflare Pages: `https://qr-attendance-system.pages.dev/`
- Atau URL custom yang telah dikonfigurasi

### 2. Izin Kamera

Saat pertama kali menggunakan scanner, browser akan meminta izin untuk mengakses kamera:

1. Klik **"Allow"** atau **"Izinkan"** saat popup muncul
2. Jika terlewat, klik ikon kamera di address bar browser
3. Pilih **"Always allow"** untuk kemudahan penggunaan

### 3. Persiapan QR Code Siswa

Pastikan setiap siswa memiliki QR code dengan format yang benar:

**Format yang Didukung:**
- `Nama: FATIH` (Recommended)
- `{"name": "FATIH"}`
- `FATIH` (nama langsung)

**Spesifikasi QR Code:**
- Ukuran minimal: 2x2 cm saat dicetak
- Resolusi: Minimal 150 DPI
- Kontras: Hitam di atas putih untuk hasil terbaik

## Cara Menggunakan Scanner

### 1. Memulai Scanner

1. **Buka Aplikasi**: Akses URL aplikasi di browser
2. **Klik "Mulai Scanner"**: Tombol biru dengan ikon kamera
3. **Berikan Izin**: Allow akses kamera jika diminta
4. **Tunggu Aktivasi**: Scanner akan aktif dalam beberapa detik

### 2. Melakukan Scan

1. **Posisikan QR Code**: 
   - Jarak optimal: 10-30 cm dari kamera
   - Pastikan QR code berada dalam kotak scanner
   - Hindari bayangan atau pantulan cahaya

2. **Tunggu Deteksi**:
   - Scanner akan otomatis mendeteksi QR code
   - Tidak perlu menekan tombol apapun
   - Proses deteksi biasanya 1-2 detik

3. **Konfirmasi Hasil**:
   - Modal popup akan muncul menunjukkan hasil
   - ✅ **Hijau**: Absensi berhasil dicatat
   - ❌ **Merah**: Absensi gagal (sudah absen/error)

### 3. Menghentikan Scanner

- **Otomatis**: Scanner akan berhenti setelah scan berhasil
- **Manual**: Klik tombol "Stop Scanner" (merah)
- **Hemat Baterai**: Selalu stop scanner saat tidak digunakan

## Mengelola Data Absensi

### 1. Melihat Log Absensi Hari Ini

Di bagian **"Log Absensi Hari Ini"** Anda dapat melihat:

- **Tanggal**: Tanggal absensi saat ini
- **Daftar Siswa**: Nama siswa yang sudah absen
- **Waktu Scan**: Jam berapa siswa melakukan absensi
- **Status**: Badge "Hadir" untuk konfirmasi

### 2. Informasi yang Ditampilkan

Setiap entry absensi menampilkan:
```
NAMA SISWA
Waktu: 08:30:45
[Badge: Hadir]
```

### 3. Urutan Data

- Data diurutkan berdasarkan waktu scan terbaru
- Siswa yang baru saja absen muncul di atas
- Maksimal tampilan: Scroll jika data banyak

## Export Data

### 1. Cara Export

1. **Klik "Export Data"**: Tombol hijau di kanan atas log absensi
2. **Tunggu Proses**: File akan otomatis ter-download
3. **Cek Download**: File tersimpan di folder Download browser

### 2. Format File CSV

File yang di-export berformat CSV dengan struktur:
```csv
Nama,Waktu,Tanggal,Status
"FATIH","08:30:45","2025-08-01","Hadir"
"BUDI","08:31:20","2025-08-01","Hadir"
```

### 3. Nama File

Format nama file: `absensi_YYYY-MM-DD.csv`
Contoh: `absensi_2025-08-01.csv`

### 4. Membuka File CSV

- **Excel**: Buka langsung atau Import Data
- **Google Sheets**: Upload file atau Import
- **LibreOffice Calc**: Open file langsung
- **Text Editor**: Untuk melihat raw data

## Troubleshooting

### 1. Scanner Tidak Muncul

**Gejala**: Tombol "Mulai Scanner" tidak berfungsi

**Penyebab & Solusi**:
- ❌ **Tidak ada kamera**: Gunakan device dengan kamera
- ❌ **Izin ditolak**: Refresh page dan berikan izin kamera
- ❌ **Browser tidak support**: Gunakan Chrome, Safari, atau Firefox
- ❌ **Tidak HTTPS**: Pastikan URL menggunakan https://

### 2. QR Code Tidak Terbaca

**Gejala**: Scanner aktif tapi tidak mendeteksi QR code

**Penyebab & Solusi**:
- ❌ **Format salah**: Pastikan QR berisi "Nama: FATIH"
- ❌ **QR terlalu kecil**: Gunakan QR minimal 2x2 cm
- ❌ **Pencahayaan kurang**: Pindah ke tempat lebih terang
- ❌ **QR buram/rusak**: Cetak ulang QR code
- ❌ **Jarak terlalu jauh**: Dekatkan QR ke kamera (10-30 cm)

### 3. Absensi Ditolak

**Gejala**: Modal merah muncul dengan pesan error

**Penyebab & Solusi**:
- ❌ **Sudah absen**: Siswa sudah melakukan absensi hari ini
- ❌ **Format QR salah**: Periksa isi QR code
- ❌ **Nama tidak valid**: Pastikan nama dalam QR code benar

### 4. Data Hilang

**Gejala**: Log absensi kosong setelah refresh

**Penyebab & Solusi**:
- ❌ **Mode Incognito**: Jangan gunakan private browsing
- ❌ **Clear Data**: Browser menghapus localStorage
- ❌ **Ganti Browser**: Data tersimpan per browser
- ✅ **Solusi**: Export data secara berkala

### 5. Export Tidak Berfungsi

**Gejala**: Klik export tapi file tidak ter-download

**Penyebab & Solusi**:
- ❌ **Popup blocker**: Disable popup blocker
- ❌ **Download blocked**: Check browser download settings
- ❌ **Tidak ada data**: Pastikan ada data absensi hari ini

## Tips dan Best Practices

### 1. Persiapan Harian

**Sebelum Mulai Absensi:**
- ✅ Test scanner dengan 1-2 QR code
- ✅ Pastikan pencahayaan ruangan cukup
- ✅ Charge device hingga minimal 50%
- ✅ Tutup aplikasi lain untuk performa optimal

### 2. Saat Melakukan Absensi

**Untuk Efisiensi Maksimal:**
- ✅ Posisikan device stabil (gunakan tripod jika perlu)
- ✅ Minta siswa antri dengan jarak 1 meter
- ✅ Instruksikan siswa untuk menyiapkan QR code
- ✅ Stop scanner saat istirahat untuk hemat baterai

### 3. Manajemen Data

**Untuk Keamanan Data:**
- ✅ Export data setiap hari setelah absensi selesai
- ✅ Backup file CSV ke cloud storage (Google Drive, OneDrive)
- ✅ Gunakan browser yang sama setiap hari
- ✅ Jangan clear browser data tanpa export terlebih dahulu

### 4. Optimasi Performa

**Untuk Pengalaman Terbaik:**
- ✅ Gunakan Chrome atau Safari untuk performa terbaik
- ✅ Tutup tab browser lain saat scanning
- ✅ Restart browser jika scanner menjadi lambat
- ✅ Update browser secara berkala

### 5. Keamanan

**Untuk Melindungi Data:**
- ✅ Jangan biarkan device tanpa pengawasan
- ✅ Logout dari akun browser di device publik
- ✅ Gunakan device pribadi jika memungkinkan
- ✅ Backup data ke multiple lokasi

## FAQ (Frequently Asked Questions)

### Q: Apakah bisa digunakan offline?
**A**: Tidak, aplikasi memerlukan koneksi internet untuk load library QR scanner. Namun setelah load, scanning bisa dilakukan tanpa internet.

### Q: Berapa maksimal siswa yang bisa diabsen?
**A**: Tidak ada batasan teknis. Sistem dapat menangani ratusan siswa per hari.

### Q: Apakah data aman?
**A**: Data tersimpan lokal di browser admin, tidak dikirim ke server manapun. Pastikan export data secara berkala.

### Q: Bisa digunakan di tablet?
**A**: Ya, aplikasi responsive dan optimal untuk tablet dengan kamera.

### Q: Bagaimana jika QR code rusak?
**A**: Cetak ulang QR code dengan format yang sama. Pastikan kualitas cetak baik.

### Q: Bisa scan multiple QR sekaligus?
**A**: Tidak, sistem dirancang untuk scan satu per satu untuk akurasi data.

## Kontak Support

Jika mengalami masalah yang tidak tercakup dalam manual ini:

1. **Check GitHub Issues**: Lihat apakah masalah sudah dilaporkan
2. **Buat Issue Baru**: Jelaskan masalah dengan detail
3. **Sertakan Info**:
   - Browser dan versi
   - Device yang digunakan
   - Screenshot error (jika ada)
   - Langkah untuk reproduce masalah

---

**Versi Manual**: 1.0  
**Tanggal Update**: 1 Agustus 2025  
**Kompatibilitas**: Chrome 90+, Safari 14+, Firefox 88+

