# NOERA — Fashion & Lifestyle (Website E-Commerce)
HTML + CSS + Vanilla JavaScript. Tanpa framework, tanpa build, tanpa internet (font sudah lokal).

## Cara menjalankan
1. Ekstrak folder, lalu buka `index.html` di browser (klik dua kali). Atau jalankan `python -m http.server` lalu buka http://localhost:8000.
2. Tidak butuh koneksi internet: font Poppins & Cormorant Garamond disimpan di `assets/fonts/` (dimuat lewat `css/fonts.css`).

## Halaman
| File | Isi |
|---|---|
| `index.html` | Beranda: hero 7 slide, kategori, produk unggulan, belanja per warna, asal usul, newsletter |
| `produk.html` | Katalog: filter kategori & warna, cari, urutkan (`?cat=`, `?color=`, `?q=`, `?sort=new`) |
| `detail.html?id=…` | Detail produk: pilihan warna/ukuran/jumlah, cerita & asal usul, spesifikasi, produk terkait |
| `cart.html` | Keranjang, kode promo, progres gratis ongkir |
| `checkout.html` → `konfirmasi.html` | Form validasi, pilihan pengiriman/pembayaran (simulasi), status pesanan |
| `pesanan.html` | Riwayat pesanan; klik pesanan untuk detail, pelacakan, dan "Beli lagi" |
| `wishlist.html` | Produk favorit |
| `cerita.html` | Cerita & asal usul 7 outfit (fakta bersumber + narasi Noera + lini masa) dan kuis |
| `about.html` · `contact.html` · `info.html` | Tentang, kontak (pesan tersimpan di localStorage), shipping/returns/FAQ/size guide |

## Struktur kode
- `css/fonts.css` (font lokal) · `css/style.css` (gaya dasar) · `css/luxe.css` (tema akhir, menimpa style.css)
- `js/products.js` — SATU sumber data produk & harga (100 varian warna, 30 model). Ganti harga/produk di sini.
- `js/script.js` — header/footer, keranjang, wishlist, katalog, detail, pesanan
- `js/checkout.js` — validasi checkout, pembuatan pesanan, halaman konfirmasi
- `js/contact.js` — validasi & pengiriman form kontak
- `js/fx.js` — layar PLAY, musik latar, transisi halaman, animasi keranjang
- `js/stories.js` — data cerita, fakta, sumber, kuis
- `assets/images` (foto produk + logo-noera.svg), `assets/backsound` (3 file mp3), `assets/fonts`

## Catatan
- Keranjang, wishlist, pesanan, dan pesan kontak disimpan di `localStorage`. Pembayaran hanya simulasi.
- Diskon 10% untuk belanja ≥ Rp1.500.000; gratis ongkir (Regular) ≥ Rp500.000 setelah diskon.
- Kode promo di keranjang: `NOERA10` (10%), `GRATISONGKIR`, `KUIS15` (15%, didapat dari kuis di halaman Cerita).
- Musik: layar PLAY muncul sekali per sesi di beranda. Tombol ♪ di navbar (atau tekan M) untuk nyala/mati; panel ▾ untuk volume, pilihan lagu, suara keranjang. Ganti file di `assets/backsound/` dengan nama sama untuk mengganti lagu.
- Sebagian besar produk memakai 1 foto utama; galeri 3–4 foto hanya untuk kategori sepatu.
- Tautan sumber di `cerita.html` mengarah ke situs luar dan butuh internet.

## Riwayat perbaikan v7
- Font Google Fonts (yang tidak pernah termuat karena atribut `onload` rusak) diganti font lokal.
- Header kini benar-benar menempel saat scroll (sebelumnya class `sc` bentrok dengan class hero) dan tidak lagi membuat halaman melebar di mobile.
- Klik swatch warna pada kartu produk tidak lagi error; fungsi ganda (`card`, `pageOrders`, `pageContact`) dirapikan.
- Tombol back-to-top & progress bar tidak lagi dobel; counter hero menampilkan jumlah slide yang benar.
- Detail produk: tampilan "tidak ditemukan" untuk id tidak valid, produk terkait tanpa duplikat, thumbnail disembunyikan bila hanya 1 foto.
- Favicon di semua halaman, link kategori beranda lebih spesifik, kartu produk tanpa kotak ganda, filter warna tidak lagi memuat "Eau de Parfum".
