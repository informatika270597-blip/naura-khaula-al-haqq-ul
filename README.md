# NOERA — Fashion & Lifestyle (Website E-Commerce)
HTML + CSS + Vanilla JavaScript. Tanpa framework.

## Cara menjalankan
1. Ekstrak folder, lalu buka `index.html` di browser (klik dua kali). Atau jalankan `python -m http.server` lalu buka http://localhost:8000.
2. Koneksi internet hanya dibutuhkan untuk font Poppins (ada fallback jika offline).

## Struktur
index.html (Home) · pesanan.html (riwayat & detail pesanan) · produk.html (katalog: filter, cari, sort) · detail.html?id=1..21 (3 foto + pilihan warna per produk) · cart.html · checkout.html · konfirmasi.html · pesanan.html (riwayat & detail produk yang dipesan)
css/style.css · js/products.js (SATU sumber data produk & harga) · js/script.js (navbar, cart, katalog, detail) · js/checkout.js (validasi, order, konfirmasi)
assets/images (foto produk dari gambar referensi + logo-noera.svg)

## Catatan
- Ganti harga/produk di `js/products.js`. Ganti `logo-noera.svg` dengan logo asli (PNG/SVG) bila ada.
- Keranjang & pesanan disimpan di localStorage. Pembayaran hanya simulasi.
- Diskon 10% untuk belanja ≥ Rp1.500.000; gratis ongkir ≥ Rp500.000 (setelah diskon).
