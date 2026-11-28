# Patch Kalender Event / Tanggal Penting Bintan

Patch ini menambahkan modul Kalender Event tanpa mengubah database destinasi, AI keramaian, itinerary, rute, atau layer 3D Nongsa.

## File yang diganti

- `app.py`
- `templates/admin.html`
- `templates/index.html`
- `static/script.js`
- `static/style.css`

Jangan hapus atau mengganti file berikut dari project lokal Anda:

- `instance/destinasi_bintan.db`
- `static/data/nongsa-building-layers.geojson`
- folder `static/uploads/`

## Cara memasang

1. Backup project dan database terlebih dahulu.
2. Copy lima file patch ke folder project sesuai strukturnya.
3. Jalankan ulang aplikasi:

```bash
python app.py
```

Saat aplikasi pertama kali dijalankan, SQLAlchemy otomatis membuat tabel baru `event`. Data destinasi yang sudah ada tidak dihapus.

## Cara menggunakan

1. Login sebagai admin.
2. Buka `/admin`.
3. Pilih tab **Kelola Event**.
4. Isi judul, tanggal, lokasi, kategori, dan informasi lainnya.
5. Gunakan status **Terbit** agar event muncul pada halaman pengguna. Status **Draf** hanya tersimpan di admin.
6. Di halaman peta, klik tombol **Kalender Event** pada navbar.

## Fitur yang tersedia

- CRUD event melalui admin.
- Event satu hari atau beberapa hari.
- Waktu mulai/selesai opsional.
- Gambar dari URL atau upload.
- Status Terbit/Draf.
- Kalender bulanan responsif.
- Penanda pada tanggal yang memiliki event.
- Daftar event terdekat ketika tanggal pilihan kosong.
- Tombol **Lihat di Peta** jika latitude dan longitude diisi.
- Link informasi eksternal opsional.

## Catatan koordinat

Latitude dan longitude harus diisi berpasangan. Bila keduanya kosong, event tetap tampil di kalender tetapi tombol **Lihat di Peta** tidak ditampilkan.
