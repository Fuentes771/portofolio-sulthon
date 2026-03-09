# Profile Photo

📁 **Lokasi untuk menyimpan foto profil Anda**

## 🖼️ Cara Mengganti Foto Profil

### 1. Siapkan Foto Anda

**Spesifikasi Foto:**
- **Format**: JPG atau PNG (JPG lebih disarankan)
- **Orientasi**: Portrait (vertikal)
- **Aspect Ratio**: 3:4 (contoh: 300x400, 600x800, 900x1200)
- **Ukuran**: Lebar minimal 400px, ideal 600-800px
- **Ukuran File**: Maksimal 200-300KB (kompres jika terlalu besar)

### 2. Nama File

Simpan foto Anda dengan nama:
```
profile.jpg
```
atau
```
profile.png
```

### 3. Lokasi File

Letakkan file di folder ini:
```
C:\Website\portofolio-sulthon\public\images\profile\
```

Contoh path lengkap:
```
C:\Website\portofolio-sulthon\public\images\profile\profile.jpg
```

## 📸 Tips Foto Profil yang Baik

✅ **DO:**
- Gunakan foto close-up atau half-body
- Background yang bersih/netral (atau bisa di-blur)
- Pencahayaan yang baik dan merata
- Ekspresi profesional tapi friendly
- Pakaian rapi (casual smart atau formal)

❌ **DON'T:**
- Foto terlalu jauh (full body dari kejauhan)
- Background berantakan atau ramai
- Pencahayaan gelap atau overexposed
- Foto selfie dengan angle aneh
- Resolusi terlalu rendah/blur

## 🎨 Editing Foto (Opsional)

Jika mau, Anda bisa:
1. **Crop** foto ke rasio 3:4
2. **Blur background** untuk fokus ke wajah
3. **Adjust brightness/contrast** untuk pencahayaan lebih baik
4. **Kompres** jika ukuran file >300KB

**Tools yang bisa digunakan:**
- Online: [Photopea](https://www.photopea.com) (gratis, seperti Photoshop)
- Online: [Remove.bg](https://www.remove.bg) (hapus background)
- Desktop: Paint, GIMP, atau Photoshop

## 🔧 Kompres Gambar

Jika file terlalu besar (>300KB), kompres dengan:
- **TinyPNG**: https://tinypng.com
- **Squoosh**: https://squoosh.app
- **Compressor.io**: https://compressor.io

## ✅ Struktur Akhir

```
public/images/profile/
├── README.md (file ini)
└── profile.jpg  ← Foto Anda di sini
```

## 🔄 Update & Refresh

Setelah menyimpan foto:
1. **Restart dev server** (stop dengan Ctrl+C, lalu `npm run dev`)
2. **Hard refresh browser** (Ctrl+Shift+R)
3. Buka halaman `/about` untuk melihat foto baru Anda

---

**Note:** Foto sudah otomatis ter-update di kode. Tinggal simpan file `profile.jpg` atau `profile.png` di folder ini!
