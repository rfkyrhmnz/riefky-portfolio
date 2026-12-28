# Muhammad Riefky Rahmana — Portfolio

Web portofolio interaktif untuk **Muhammad Riefky Rahmana** (**Video Editor & Developer**) dengan gaya animasi scroll parallax, overlay interaktif, folder 3D glassmorphic, transisi tema Dark → Light, dan showcase project dev.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173`.

## Cara Mengganti Foto Asli

Ganti file gambar di folder `public/images/` dengan foto kamu sendiri (gunakan nama file yang sama):

- `public/images/portrait-main.png` — Foto wajah utama (cutout transparan) di section **About Me** & kartu **Find Me**
- `public/images/portrait-alter.png` — Layer alter-ego sunset/cyber yang muncul saat kursor diarahkan ke foto (efek reveal mask)
- `public/images/hero-subject.png` — Foto siluet tampak belakang di section **Home**
- `public/images/hero-beach-sunset.jpg` — Background parallax sunset pantai di section **Home**

## Cara Menambahkan Link Video Editan

Buka [`src/data/portfolioData.ts`](src/data/portfolioData.ts) lalu edit array `VIDEO_EDIT_SLOTS` untuk menambahkan link TikTok, Instagram Reels, YouTube, atau Google Drive editan kamu.

## Build & Deploy ke Vercel

```bash
npm run build
```

Project sudah siap dideploy langsung ke Vercel (`vercel.json` tersedia).
