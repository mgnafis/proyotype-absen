# QR Code Attendance System

Sistem absensi berbasis QR code dengan interface web admin untuk scanning dan pencatatan data absensi otomatis.

## 🚀 Fitur Utama

- ✅ **QR Scanner Real-time** - Scan QR code menggunakan kamera browser
- ✅ **Validasi Harian** - Siswa hanya bisa absen 1 kali per hari
- ✅ **Interface Responsif** - Optimal untuk mobile dan desktop
- ✅ **Export Data** - Download data absensi dalam format CSV
- ✅ **Penyimpanan Lokal** - Data tersimpan di localStorage browser
- ✅ **Modal Notifications** - Feedback real-time untuk setiap aksi

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **QR Scanner**: html5-qrcode library
- **Storage**: Browser localStorage
- **Styling**: CSS Grid, Flexbox, CSS Animations
- **Responsive**: Mobile-first design

## 📱 Format QR Code yang Didukung

Sistem mendukung beberapa format QR code:

1. **Format Nama** (Recommended): `Nama: FATIH`
2. **Format JSON**: `{"name": "FATIH"}` atau `{"nama": "FATIH"}`
3. **Format Simple**: `FATIH` (nama langsung)

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/username/qr-attendance-system.git
cd qr-attendance-system
```

### 2. Local Testing
```bash
# Menggunakan Python
python -m http.server 8080

# Atau menggunakan Node.js
npx serve .

# Akses di browser: http://localhost:8080
```

### 3. Deploy ke GitHub Pages
```bash
git add .
git commit -m "Deploy QR Attendance System"
git push origin main

# Aktifkan GitHub Pages di repository settings
# Akses di: https://username.github.io/qr-attendance-system/
```

## 📖 Dokumentasi

- **[Deployment Guide](DEPLOYMENT_GUIDE.md)** - Panduan lengkap deployment ke berbagai platform
- **[User Manual](USER_MANUAL.md)** - Manual penggunaan untuk admin
- **[Demo QR Code](fatih.png)** - Contoh QR code untuk testing

## 🎯 Cara Penggunaan

1. **Buka aplikasi** di browser (pastikan HTTPS)
2. **Klik "Mulai Scanner"** dan berikan izin kamera
3. **Arahkan kamera** ke QR code siswa
4. **Sistem otomatis** mencatat absensi jika valid
5. **Export data** ke CSV untuk backup

## 🔧 Browser Compatibility

- ✅ Chrome 90+ (Android & Desktop)
- ✅ Safari 14+ (iOS & macOS)
- ✅ Firefox 88+ (Desktop)
- ✅ Edge 90+ (Desktop)

## 📊 Demo

![QR Scanner Interface](https://via.placeholder.com/800x600/667eea/ffffff?text=QR+Scanner+Interface)

### Fitur Demo:
- Scan QR code "Nama: FATIH"
- Validasi duplikasi absensi
- Export data CSV
- Responsive mobile interface

## 🚀 Deployment Options

### GitHub Pages (Recommended)
```bash
# Push ke GitHub dan aktifkan Pages
git push origin main
# URL: https://username.github.io/qr-attendance-system/
```

### Cloudflare Pages
1. Connect repository ke Cloudflare Pages
2. Deploy otomatis dari GitHub
3. URL: `https://qr-attendance-system.pages.dev/`

### Netlify
1. Drag & drop folder ke Netlify
2. Atau connect dengan Git repository
3. URL: `https://random-name.netlify.app/`

## 🔒 Keamanan & Privacy

- **Data Lokal**: Semua data tersimpan di localStorage browser
- **No Server**: Tidak ada data yang dikirim ke server eksternal
- **HTTPS Required**: Kamera API memerlukan koneksi aman
- **Export Backup**: Data dapat di-export untuk backup

## 🛠️ Development

### Structure
```
qr-attendance-system/
├── index.html          # Main application
├── styles.css          # Styling & animations
├── script.js           # QR scanner logic
├── README.md           # This file
├── DEPLOYMENT_GUIDE.md # Deployment instructions
├── USER_MANUAL.md      # User guide
└── fatih.png          # Sample QR code
```

### Key Functions
- `AttendanceSystem` - Main application class
- `parseQRCode()` - QR code format parser
- `recordAttendance()` - Attendance recording
- `hasAttendedToday()` - Duplicate validation
- `exportData()` - CSV export functionality

## 🐛 Troubleshooting

### Scanner Tidak Berfungsi
- Pastikan menggunakan HTTPS
- Berikan izin kamera di browser
- Gunakan browser yang didukung

### QR Code Tidak Terbaca
- Periksa format QR code: "Nama: FATIH"
- Pastikan pencahayaan cukup
- Jarak optimal: 10-30 cm dari kamera

### Data Hilang
- Jangan gunakan mode incognito
- Export data secara berkala
- Gunakan browser yang sama

## 🔄 Roadmap

- [ ] Integration dengan Google Sheets API
- [ ] Multi-admin authentication
- [ ] Bulk QR code generator
- [ ] Attendance analytics dashboard
- [ ] PWA (Progressive Web App) support
- [ ] Offline functionality

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

- **GitHub Issues**: [Create new issue](https://github.com/username/qr-attendance-system/issues)
- **Documentation**: Check `USER_MANUAL.md` for detailed usage
- **Deployment Help**: See `DEPLOYMENT_GUIDE.md`

## 🙏 Acknowledgments

- [html5-qrcode](https://github.com/mebjas/html5-qrcode) - QR code scanning library
- [GitHub Pages](https://pages.github.com/) - Free hosting platform
- [Cloudflare Pages](https://pages.cloudflare.com/) - Alternative hosting

---

**Made with ❤️ for easy attendance management**

