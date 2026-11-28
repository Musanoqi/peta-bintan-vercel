TAHAP V2 - NONGSA 3D LAYER GEOJSON + GLB

Basis project:
peta-bintan-3d-trial-cleaned-button-fix.zip -> v1 GeoJSON kategori -> v2 GLB kategori.

Fitur yang ditambahkan pada tahap v2:
1. Trial 3D Panel tetap dipertahankan.
2. Navbar Destinasi Nongsa berisi Hotel, RS, dan Restoran.
3. Mode GeoJSON:
   - Klik GeoJSON, lalu pilih Hotel/RS/Restoran.
   - Hanya layer GeoJSON kategori yang dipilih yang tampil.
   - Kategori lain otomatis disembunyikan.
4. Mode GLB:
   - Klik GLB, lalu pilih Hotel/RS/Restoran.
   - Hanya model GLB kategori yang dipilih yang tampil.
   - Kategori lain otomatis disembunyikan melalui render guard custom layer.
5. Mode GeoJSON dan GLB dibuat saling eksklusif agar objek tidak menumpuk.

File penting:
- templates/index.html
- static/script.js
- static/data/nongsa-demo-3d-destinations.geojson
- static/models/nongsa-hotel-demo.glb
- static/models/nongsa-hospital-demo.glb
- static/models/nongsa-restaurant-demo.glb

Cara mengganti model GLB dummy:
1. Letakkan file model .glb baru di folder static/models/.
2. Buka static/script.js.
3. Cari object NONGSA_TRIAL_CATEGORIES.
4. Ubah properti glbUrl sesuai nama file model, misalnya:
   glbUrl: "/static/models/hotel-asli.glb"
5. Jika ukuran belum sesuai, ubah glbScale.
6. Jika posisi belum sesuai, ubah glbOrigin dengan format [longitude, latitude].
