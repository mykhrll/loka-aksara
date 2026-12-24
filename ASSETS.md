# Daftar Aset dan Lisensi

Semua file pihak ketiga yang dipakai harus mempertahankan lisensi asal. `web/public/assets/manifest.json` adalah manifest path/kredit yang dibaca oleh loader. Paket mentah besar tidak masuk Git.

| Sumber | Status sekarang | Lisensi/akses | Path dan tindakan |
|---|---|---|---|
| [KayKit Medieval Hexagon](https://kaylousberg.itch.io/kaykit-medieval-hexagon) · [mirror GitHub](https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0) | **Terpasang otomatis**: sampel rumah GLTF, BIN, PNG, dan LICENSE diunduh dan dipakai di dunia | CC0 1.0 menurut README/lisensi mirror resmi | `web/public/assets/env/medieval/`; ulangi `npm run fetch:assets`. |
| [KayKit Forest](https://kaylousberg.itch.io/kaykit-forest) | Menunggu unduh manual | CC0; paket free tier dari itch.io | Letakkan GLB/GLTF di `web/public/assets/env/forest/`. |
| [Kenney Building Kit](https://kenney-assets.itch.io/building-kit) | Menunggu unduh manual | CC0 1.0 Universal | `web/public/assets/env/buildings/`. Loader mencoba `model.glb` atau `model.gltf`. |
| [KayKit Adventurers](https://kaylousberg.itch.io/kaykit-adventurers) · [mirror GitHub](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0) | **Terpasang otomatis**: Mage.glb dimuat sebagai karakter utama | CC0 1.0 menurut mirror resmi | `web/public/assets/characters/kaykit/Mage.glb`; loader memilih klip bila tersedia. |
| [Quaternius Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html) | Menunggu unduh manual | CC0 | `web/public/assets/characters/quaternius/`; loader mencoba `character.glb`. |
| [Mixamo](https://www.mixamo.com/) | Login/unduh manual | Akun Adobe dan ketentuan Adobe | `web/public/assets/animations/mixamo/`; ekspor/retarget ke GLB atau VRMA. |
| [VRoid Hub](https://hub.vroid.com/en) | Menunggu unduh dan cek izin | Lisensi/izin per kreator | `web/public/assets/characters/vrm/avatar.vrm`; simpan nama kreator, URL, dan izin di metadata kredit. |
| [Poly Haven](https://polyhaven.com/id) · [API publik](https://api.polyhaven.com) | **Terpasang otomatis**: HDRI `autumn_field` 1K diunduh dari endpoint resmi dan dipakai sebagai environment | CC0; request API memakai User-Agent proyek dan game mencantumkan kredit API | `web/public/assets/hdri/environment.hdr`, beserta `CREDIT.txt`. |
| [Sketchfab](https://sketchfab.com/feed) | Login/unduh dan cek izin manual | Lisensi per model; Download API bisa perlu akun/token dan atribusi | `web/public/assets/sketchfab/`; tulis kreator, URL, lisensi, dan bentuk atribusi sebelum dipakai. Jangan simpan token di klien. |
| [SpacetimeDB](https://spacetimedb.com/home) | Modul dasar disiapkan, layanan belum dideploy | Syarat layanan | Modul opsional `spacetimedb/`, tanpa ketergantungan pada workspace Cargo utama. |

## Path karakter dan animasi

- Model VRM: `web/public/assets/characters/vrm/avatar.vrm` atau `web/public/models/player.vrm`.
- Dunia Godot/GLB: `web/public/models/world.glb`.
- VRMA bernama `idle.vrma`, `walk.vrma`, `run.vrma`, `jump.vrma`, `attack.vrma`, dan `interact.vrma`: `web/public/animations/vrma/`.
- HDRI: `web/public/assets/hdri/environment.hdr`.
- Logo: `web/public/icon.png`.

Folder kategori yang disiapkan: `env/medieval`, `env/forest`, `env/buildings`, `characters/kaykit`, `characters/quaternius`, `characters/vrm`, `animations/vrma`, `animations/mixamo`, `hdri`, `pbr`, dan `sketchfab`.

Gunakan `npm run verify:assets` untuk validasi format, ukuran, JSON glTF, dan referensi BIN/tekstur. Sampel otomatis menggunakan raw file dari mirror KayKit resmi, bukan gambar/model palsu. Aset eksternal dapat gagal dimuat tanpa merusak fallback prosedural.

## Langkah unduh manual dan lisensi

- KayKit Forest, Kenney Building Kit, dan Quaternius: unduh dari tombol resmi, ekstrak, pilih GLB/GLTF, lalu taruh di folder manifest. Skrip tidak melewati login atau paywall.
- Mixamo: masuk sendiri melalui Adobe, unduh klip idle/walk/run/jump/attack/interact sesuai ketentuan akun, retarget FBX di Blender, lalu ekspor GLB/VRMA.
- VRoid Hub: gunakan avatar hanya jika kreator mengizinkan pemakaian game; catat kreator, URL, syarat, dan atribusi.
- Sketchfab: unduh hanya model yang lisensinya mengizinkan pemakaian; catat judul, kreator, URL, lisensi, atribusi, dan jangan masukkan token API ke klien.
- Poly Haven: sampel `autumn_field` CC0 memakai User-Agent `LokaAksara/0.1.0`; materi distribusi harus mencantumkan kredit “Powered by Poly Haven”.