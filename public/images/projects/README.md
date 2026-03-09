# Project Images

📁 **Lokasi yang BENAR untuk menyimpan gambar project**

Simpan gambar screenshot project Anda di folder INI:
```
C:\Website\portofolio-sulthon\public\images\projects\
```

## ✅ Nama File yang Dibutuhkan

1. `tsunami-dashboard.jpg` - Screenshot Tsunami Monitoring Dashboard
2. `village-hub.jpg` - Screenshot Village Digital Hub (Pekon Teluk Kiluan)
3. `sintaks.jpg` - Screenshot SINTAKS (Sistem Penataan Kontak)
4. `sipaduka.jpg` - Screenshot SIPADUKA

## 📸 Cara Mengambil Screenshot

1. Buka website project di browser (Chrome/Edge)
2. Tekan F11 untuk fullscreen mode (opsional)
3. Atur zoom browser ke 100%
4. Screenshot halaman utama/landing page yang paling menarik:
   - Windows: Win + Shift + S (Snipping Tool)
   - Atau gunakan browser extension seperti "Full Page Screen Capture"
5. Crop jika perlu untuk menampilkan bagian terbaik
6. Simpan dengan nama file sesuai di atas

## 🎨 Spesifikasi Gambar

- **Format**: JPG atau PNG (JPG lebih kecil ukurannya)
- **Ukuran**: 
  - Lebar: 1200px - 1920px (ideal 1440px)
  - Tinggi: 600px - 1000px
- **Orientasi**: Landscape (horizontal)
- **Aspect Ratio**: 16:9 atau 3:2 (recommended)
- **Ukuran File**: Maksimal 300-500KB per gambar

## 🔧 Tools Kompres Gambar (jika diperlukan)

Jika gambar terlalu besar (>500KB), gunakan salah satu:

- **TinyPNG**: https://tinypng.com (recommended, drag & drop)
- **Squoosh**: https://squoosh.app (advanced, bisa atur kualitas)
- **Compressor.io**: https://compressor.io

## 💡 Tips Screenshot yang Bagus

✅ DO:
- Ambil screenshot saat website sudah fully loaded
- Pastikan tidak ada error/broken image
- Pilih halaman dengan design yang paling menarik
- Screenshot pada mode yang sesuai (light/dark mode)

❌ DON'T:
- Screenshot dengan browser developer tools terbuka
- Screenshot dengan address bar yang terlalu terlihat
- Gambar blur atau pixelated
- Ukuran file terlalu besar (>1MB)

## 📂 Struktur Akhir

Setelah selesai, folder ini akan terlihat seperti:

```
public/images/projects/
├── README.md (file ini)
├── tsunami-dashboard.jpg  ← Screenshot Tsunami Dashboard
├── village-hub.jpg         ← Screenshot Village Hub
├── sintaks.jpg             ← Screenshot SINTAKS
└── sipaduka.jpg            ← Screenshot SIPADUKA
```

## 🚀 Setelah Upload Gambar

1. Simpan semua gambar dengan nama yang benar di folder ini
2. Refresh browser (Ctrl + Shift + R untuk hard refresh)
3. Klik project card untuk melihat detail dengan gambar
4. Jika gambar tidak muncul, coba restart dev server:
   ```
   npm run dev
   ```

## ❓ Troubleshooting

**Gambar tidak muncul?**
- ✅ Pastikan nama file PERSIS sama (case-sensitive)
- ✅ Pastikan format file .jpg atau .png
- ✅ Cek path: harus di `public/images/projects/` (root project)
- ✅ Hard refresh browser: Ctrl + Shift + R
- ✅ Restart dev server jika masih tidak muncul

**Gambar muncul tapi pecah/blur?**
- ✅ Upload ulang dengan resolusi lebih tinggi (min 1200px width)
- ✅ Pastikan tidak terlalu dikompres

---

Need help? Check Next.js Image documentation: https://nextjs.org/docs/app/api-reference/components/image
