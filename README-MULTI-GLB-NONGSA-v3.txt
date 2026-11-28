Peta Bintan - Nongsa Multi GLB v3
=================================

Perubahan utama:
1. Setiap kategori destinasi Nongsa sekarang mendukung lebih dari satu model GLB.
2. Konfigurasi model ada di static/script.js pada object NONGSA_TRIAL_CATEGORIES.
3. Field baru yang dipakai adalah glbModels.
4. GLB sekarang di-load per kategori yang dipilih, bukan semua kategori sekaligus. Ini lebih ringan untuk model besar.

Contoh konfigurasi:

rumah_sakit: {
  label: "Rumah Sakit",
  ...
  glbModels: [
    {
      label: "Rumah Sakit 1",
      layerId: "trial-nongsa-glb-rumah-sakit-1-layer",
      url: "/static/models/nongsa-hospital-demo.glb",
      origin: [104.1035, 1.1848],
      altitude: 0,
      scale: 90,
      rotation: [Math.PI / 2, 0, 0],
    },
    {
      label: "Rumah Sakit 2",
      layerId: "trial-nongsa-glb-rumah-sakit-2-layer",
      url: "/static/models/nongsa-hospital-demo.glb",
      origin: [104.1048, 1.1856],
      altitude: 0,
      scale: 82,
      rotation: [Math.PI / 2, 0, -Math.PI / 12],
    },
  ],
}

Cara menambah model ketiga:
1. Taruh file GLB di static/models/
2. Tambahkan object baru di glbModels.
3. Pastikan layerId unik.
4. Pastikan url sesuai nama file.
5. Atur origin dalam format [longitude, latitude].
6. Atur scale sesuai ukuran model.

Catatan:
- Jika satu kategori aktif, semua GLB pada kategori tersebut akan muncul bersamaan.
- Jika kategori lain diklik, kategori sebelumnya akan hilang sementara.
- Mode GeoJSON dan GLB tetap saling eksklusif.

Optimasi v3:
- Jika dua model memakai url GLB yang sama, file GLB hanya di-load sekali lalu scene-nya di-clone ke titik lain.
- Ini membantu mengurangi request file berulang ketika satu kategori memakai model yang sama di beberapa lokasi.
