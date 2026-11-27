# ANPR Residen (aplikasi telefon)

Disediakan untuk Ir. Ts. Dr. Muhammad Hafiz HASSAN, Universiti Sains Malaysia. Versi 1.1.0.

Aplikasi web boleh pasang (PWA) untuk mengenal pasti jenis kenderaan (motor, kereta, van, lori) dan membaca plat Malaysia menggunakan kamera telefon. Semua pemprosesan berlaku dalam telefon.

## Fail dalam repo (semua di folder utama)
| Fail | Fungsi |
|---|---|
| `index.html` | Aplikasi |
| `manifest.json` | Maklumat pemasangan (nama, ikon, warna) |
| `sw.js` | Service worker: membolehkan pemasangan dan guna luar talian selepas dibuka sekali |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Ikon aplikasi |

## Terbitkan di GitHub Pages (boleh dari telefon)
1. Log masuk github.com (`mhh-ppkm`) > **New repository** > nama `anpr-residen` > **Public** > **Create repository**.
2. **Add file > Upload files** > pilih KESEMUA 7 fail di atas (jangan masukkan dalam folder) > **Commit changes**.
3. **Settings > Pages** > Branch `main`, folder `/ (root)` > **Save**.
4. Tunggu 1 hingga 2 minit, kemudian buka `https://mhh-ppkm.github.io/anpr-residen/`.

## Pasang ke telefon
- **Android (Chrome):** buka pautan, tekan butang **Pasang aplikasi** dalam laman, atau menu ⋮ > **Install app / Add to Home screen**.
- **iPhone (Safari sahaja):** buka pautan dalam Safari > butang **Kongsi** > **Add to Home Screen** > **Add**.
- Buka aplikasi dari ikon ANPR di skrin utama. Kali pertama perlu internet (model sekitar 15 MB). Selepas itu ia boleh dibuka luar talian.

## Cara guna
- **Imbas:** tekan Mula kamera, benarkan kamera, letak plat dalam kotak kuning. Plat motor dua baris dikesan automatik bila motor dikesan, atau pilih *Motor: 2 baris*.
- **Lampu suluh:** muncul pada telefon Android yang menyokongnya, untuk waktu malam.
- **Muat naik gambar:** uji dengan gambar sedia ada (JPG/PNG).
- **Residen:** tambah, cari, padam (tekan dua kali), import/eksport CSV `plat,jenis,nama,unit`.
- **Log:** rekod BUKA/TOLAK, eksport CSV. Kenderaan yang sama tidak direkod berulang dalam 20 saat.

## Kemas kini aplikasi
Muat naik `index.html` baharu ke repo. Jika `sw.js` berubah, tukar nombor `VER` di dalamnya. Pengguna akan melihat butang **Muat semula sekarang**.

## Had
- Data residen dan log disimpan dalam telefon itu sahaja. Guna eksport/import CSV untuk salin ke telefon lain.
- Aplikasi tidak membuka barrier; ia untuk ujian ketepatan di tapak.
- Pengesan kenderaan ialah model umum (COCO-SSD). Van dianggar daripada bentuk kotak kereta.
