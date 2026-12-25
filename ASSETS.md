# Daftar Aset dan Lisensi

Semua file pihak ketiga yang dipakai harus mempertahankan lisensi asal. `web/public/assets/manifest.json` adalah manifest path/kredit yang dibaca oleh loader. Paket mentah besar tidak masuk Git.

| Sumber | Status sekarang | Lisensi/akses | Path dan tindakan |
|---|---|---|---|
| [KayKit Medieval Hexagon](https://kaylousberg.itch.io/kaykit-medieval-hexagon) · [mirror GitHub](https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0) | **Terpasang otomatis**: sampel rumah GLTF, BIN, PNG, dan LICENSE diunduh dan dipakai di dunia | CC0 1.0 menurut README/lisensi mirror resmi | `web/public/assets/env/medieval/`; ulangi `npm run fetch:assets`. |
| [KayKit Forest](https://kaylousberg.itch.io/kaykit-forest) | **Terpasang terpilih**: 5 model GLTF untuk pohon, semak, batu, dan rumput | CC0; `License.txt` disalin bersama subset | `web/public/assets/env/forest/`; model dimuat dan ditanam sebagai variasi lingkungan. |
| [Kenney Building Kit](https://kenney-assets.itch.io/building-kit) | **Terpasang terpilih**: 79 GLB modular (0,83 MB) untuk bangunan | CC0 1.0 Universal; `License.txt` disertakan | `web/public/assets/env/buildings/`; loader merakit lantai, dinding, pintu, jendela, dan atap. |
| [KayKit Adventurers](https://kaylousberg.itch.io/kaykit-adventurers) · [mirror GitHub](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0) | **Terpasang otomatis**: Mage.glb dimuat sebagai karakter utama | CC0 1.0 menurut mirror resmi | `web/public/assets/characters/kaykit/Mage.glb`; loader memilih klip bila tersedia. |
| [Quaternius Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html) | **Terpasang terpilih**: satu model laki-laki rigged dengan satu klip animasi | CC0 1.0; `License_Standard.txt` disertakan | `web/public/assets/characters/quaternius/Superhero_Male_FullBody.gltf` beserta BIN/tekstur yang dirujuk. |
| [Mixamo](https://www.mixamo.com/) | Login/unduh manual | Akun Adobe dan ketentuan Adobe | `web/public/assets/animations/mixamo/`; ekspor/retarget ke GLB atau VRMA. |
| Pro Sword and Shield Pack (berkas lokal dari pengguna) | **Terpasang terpilih**: idle, walk, run, jump, attack, block FBX; klip dicoba pada NPC Quaternius | Folder unduhan tidak menyertakan berkas lisensi. Pengguna mengizinkan pemakaian berkas yang disediakan; status ini bukan klaim CC0 atau izin redistribusi | `web/public/assets/animations/mixamo/pro-sword/`. Loader memetakan tulang Mixamo ke rig Quaternius; FBX karakter terpisah tidak dipakai. |
| [VRoid Hub](https://hub.vroid.com/en) | Ditunda; opsional, belum diperlukan | Lisensi/izin per kreator | `web/public/assets/characters/vrm/avatar.vrm`; simpan nama kreator, URL, dan izin di metadata kredit. |
| [Poly Haven](https://polyhaven.com/id) · [API publik](https://api.polyhaven.com) | **Terpasang otomatis**: HDRI `autumn_field` 1K diunduh dari endpoint resmi dan dipakai sebagai environment | CC0; request API memakai User-Agent proyek dan game mencantumkan kredit API | `web/public/assets/hdri/environment.hdr`, beserta `CREDIT.txt`. |
| [Sketchfab](https://sketchfab.com/feed) | Ditunda; opsional, belum diperlukan | Lisensi per model; Download API bisa perlu akun/token dan atribusi | `web/public/assets/sketchfab/`; tulis kreator, URL, lisensi, dan bentuk atribusi sebelum dipakai. Jangan simpan token di klien. |
| [SpacetimeDB](https://spacetimedb.com/home) | Modul dasar disiapkan, layanan belum dideploy | Syarat layanan | Modul opsional `spacetimedb/`, tanpa ketergantungan pada workspace Cargo utama. |

## Path karakter dan animasi

- Model VRM: `web/public/assets/characters/vrm/avatar.vrm` atau `web/public/models/player.vrm`.
- Dunia Godot/GLB: `web/public/models/world.glb`.
- VRMA bernama `idle.vrma`, `walk.vrma`, `run.vrma`, `jump.vrma`, `attack.vrma`, dan `interact.vrma`: `web/public/animations/vrma/`.
- HDRI: `web/public/assets/hdri/environment.hdr`.
- Logo: `web/public/icon.png`.

Folder kategori yang disiapkan: `env/medieval`, `env/forest`, `env/buildings`, `characters/kaykit`, `characters/quaternius`, `characters/vrm`, `animations/vrma`, `animations/mixamo`, `hdri`, `pbr`, dan `sketchfab`.

Gunakan `npm run verify:assets` untuk validasi format, ukuran, JSON glTF/GLB, dan referensi BIN/tekstur. Aset di manifest berasal dari mirror resmi KayKit dan subset folder Downloads pengguna. Aset eksternal dapat gagal dimuat tanpa merusak fallback prosedural.

## Langkah unduh manual dan lisensi

KayKit Forest, Kenney, dan Quaternius kini memiliki subset lokal yang sudah dipasang. Tambahkan file lain hanya bila diperlukan, tetap sertakan lisensi paket, dan sesuaikan path manifest bila memilih model berbeda.
- Mixamo: masuk sendiri melalui Adobe, unduh klip idle/walk/run/jump/attack/interact sesuai ketentuan akun, retarget FBX di Blender, lalu ekspor GLB/VRMA.
- VRoid Hub: gunakan avatar hanya jika kreator mengizinkan pemakaian game; catat kreator, URL, syarat, dan atribusi.
- Sketchfab: unduh hanya model yang lisensinya mengizinkan pemakaian; catat judul, kreator, URL, lisensi, atribusi, dan jangan masukkan token API ke klien.
- Poly Haven: sampel `autumn_field` CC0 memakai User-Agent `LokaAksara/0.1.0`; materi distribusi harus mencantumkan kredit “Powered by Poly Haven”.


## Audit unduhan lokal

- KayKit Forest: paket memuat FBX, OBJ, glTF, tekstur, dan `License.txt`. Yang dipakai hanya lima pasangan GLTF/BIN (Tree_1_A, Tree_3_A, Bush_1_A, Rock_1_A, Grass_1_A), tekstur bersama, dan lisensi. Format FBX/OBJ duplikat tidak disalin.
- Kenney Building Kit: seluruh 79 GLB (total sekitar 0,83 MB) dan `License.txt` dipasang; FBX/OBJ/MTL duplikat tidak dibutuhkan. Loader merakit enam komponen sebagai bangunan kecil.
- Quaternius Standard: satu model `Superhero_Male_FullBody.gltf`, BIN, tujuh tekstur, dan lisensi dipasang. Dua URI tekstur normal yang tidak cocok dengan nama file paket dipenuhi dari tekstur normal pasangannya tanpa mengubah sumber asli.
- `D:\Downloads\character.fbx` adalah FBX biner versi 6100; Three.js FBXLoader menolaknya sebagai versi yang tidak didukung, jadi tidak dipasang. Enam klip dari `Pro Sword and Shield Pack` dipasang di `web/public/assets/animations/mixamo/pro-sword/`; Three.js FBXLoader dapat membaca animasi (tanpa mesh) dan frontend memetakan nama tulang Mixamo ke rig Quaternius. Folder sumber tidak memiliki berkas lisensi; penggunaan lokal dilakukan atas izin pengguna dan tidak dinyatakan CC0 atau bebas redistribusi. Bila file akan dibagikan di luar proyek, pastikan ketentuan dari halaman/penyedia pack terlebih dahulu.
- `D:\Downloads\building_home_A_blue.bin` berukuran 55.348 byte dan SHA-256-nya sama persis dengan BIN pendamping rumah KayKit yang sudah terpasang; tidak perlu disalin ulang.
- Sketchfab dan VRoid Hub tetap opsional dan belum dibutuhkan: model Mage KayKit menjadi pemain, Quaternius menjadi tokoh tambahan, dan fallback tetap tersedia. Tunda sampai ada model dengan izin yang jelas.
## Rekomendasi pack tambahan KayKit

- **KayKit Adventurers: lewati unduhan penuh.** Mage.glb sudah menjadi pemain dan Quaternius menyediakan tokoh tambahan. Bila nanti butuh satu variasi NPC saja, ambil `Knight.glb` dari mirror CC0 dan lisensinya, bukan seluruh pack.
- **KayKit Medieval Hexagon: lewati unduhan penuh.** Rumah `building_home_A_blue.gltf` dan dependensinya sudah terpasang; Kenney Building Kit menambah komponen modular. Unduh prop/tile tertentu saja bila level nanti benar-benar membutuhkan variasi tematik.
- **Sketchfab dan VRoid Hub: boleh ditunda.** Keduanya tidak dibutuhkan untuk karakter atau lingkungan saat ini; tetap gunakan fallback dan aset CC0 lokal sampai izin per model jelas.
