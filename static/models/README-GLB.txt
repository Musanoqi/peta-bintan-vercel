Folder untuk model 3D format GLB/GLTF.

Percobaan default menggunakan:
  static/models/bintan-demo.glb

Jika ingin memakai model sendiri:
1. Taruh file .glb di folder static/models/
2. Cara paling mudah: rename file menjadi bintan-demo.glb dan replace file demo.
3. Atau ubah konstanta berikut di static/script.js:
   const TRIAL_GLB_MODEL_URL = "/static/models/nama-file-kamu.glb";

Jika model tidak terlihat, ubah skala di static/script.js:
   const TRIAL_GLB_MODEL_SCALE = 110;

Catatan perbaikan:
- Render custom layer sudah disesuaikan dengan MapLibre GL JS v5 yang memakai args.defaultProjectionData.mainMatrix.
- Model otomatis dinormalisasi agar origin/ukuran model lebih mudah terlihat pada peta.
