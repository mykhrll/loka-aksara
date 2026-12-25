# Loka Aksara

![Versi](https://img.shields.io/badge/versi-0.1.0-1cb5b8) ![Lisensi](https://img.shields.io/badge/lisensi-MIT-blue) ![Rust](https://img.shields.io/badge/Rust-WASM-orange) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Vite](https://img.shields.io/badge/Vite-7-purple)

**Loka Aksara** adalah petualangan RPG 3D edukasi tentang aksara, sejarah, budaya, logika, dan numerasi Nusantara. Dunia prosedural siap dimainkan tanpa mengedit level. Sampel rumah KayKit CC0, Mage KayKit Adventurers CC0, pilihan KayKit Forest/Kenney/Quaternius dari paket lokal, dan HDRI Poly Haven CC0 sudah dipasang; lebih banyak aset gratis bisa ditambahkan dengan menaruh berkas di folder yang disediakan.

## Fitur

- Dunia 3D low-poly dengan landmark, jalan melingkar, pos prasasti, mata air, pencahayaan atmosfer, avatar prosedural, dan dukungan GLB/VRM/VRMA.
- Tiga pos belajar berisi ringkasan dan kuis pilihan ganda. Jawaban memengaruhi XP, level, HP, progres, dan catatan.
- Save lokal otomatis di `localStorage`, menu jeda, pemulihan, dan fallback luring.
- HUD responsif: minimap dan versi di kiri atas, daftar misi yang dapat disembunyikan di kiri, info karakter di kanan atas, status HP/XP di bawah, analog sentuh di kiri bawah, dan aksi di kanan bawah.
- Three.js, Rust/WASM, dan Rapier yang dimuat secara malas ketika petualangan mulai. Multiplayer SpacetimeDB bersifat opt-in.

## Arsitektur dan folder

```text
core-wasm/          logika RPG, kuis, quest, dan save Rust/WASM
web/                Vite, TypeScript, Three.js, UI dan aset statis
web/public/assets/  manifest serta aset gratis yang dipasang
scripts/            unduh/verifikasi aset, commit aman, watcher opsional
spacetimedb/        modul multiplayer opsional, terpisah dari workspace utama
level-editor/       proyek Godot opsional untuk pengguna yang ingin menyunting level
src/                sumber percobaan lama di root, dipertahankan
.github/workflows/  CI, Release Please, dan paket rilis web
```

Core Rust tidak bergantung pada DOM atau renderer. `spacetimedb/` sengaja tidak menjadi anggota Cargo workspace utama.

## Sumber aset dan layanan

| Sumber | Lisensi/akses | Cara memakai dan status lokal |
|---|---|---|
| [KayKit Medieval Hexagon](https://kaylousberg.itch.io/kaykit-medieval-hexagon) · [mirror GitHub](https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0) | CC0 | Sampel rumah GLTF + tekstur diunduh otomatis ke `web/public/assets/env/medieval/`; paket penuh bisa diambil dari itch.io. |
| [KayKit Forest](https://kaylousberg.itch.io/kaykit-forest) | CC0 free tier | Lima model GLTF terpilih dari folder unduhan lokal dipasang di `web/public/assets/env/forest/` dan digunakan sebagai pohon, semak, batu, serta rumput. |
| [Kenney Building Kit](https://kenney-assets.itch.io/building-kit) | CC0 1.0 Universal | 79 GLB terpilih dipasang di `web/public/assets/env/buildings/`; loader merakit bangunan kecil modular. |
| [KayKit Adventurers](https://kaylousberg.itch.io/kaykit-adventurers) · [mirror GitHub](https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0) | CC0 | Mage.glb dari mirror resmi sudah dipasang dan digunakan sebagai karakter pemain. |
| [Quaternius Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html) | CC0 1.0 | Satu karakter GLTF rigged beserta satu klip animasi dipasang di `web/public/assets/characters/quaternius/`. |
| [Mixamo](https://www.mixamo.com/) | Login Adobe; patuhi ketentuan aset | FBX perlu dikonversi/retarget sendiri; taruh hasil di `web/public/assets/animations/mixamo/`. |
| Pro Sword and Shield Pack (berkas pengguna) | Tidak ada lisensi disertakan; penggunaan lokal diizinkan pengguna, bukan klaim CC0 | Enam FBX animasi dipakai pada NPC Quaternius di `web/public/assets/animations/mixamo/pro-sword/`; jangan anggap ada izin redistribusi. |
| [VRoid Hub](https://hub.vroid.com/en) | Per kreator | Periksa izin penggunaan dan atribusi untuk setiap model sebelum menaruhnya di `web/public/assets/characters/vrm/`. |
| [Poly Haven](https://polyhaven.com/id) · [API](https://api.polyhaven.com) | CC0 | HDRI 1K `autumn_field` otomatis di `web/public/assets/hdri/`; request memakai User-Agent proyek serta tampilan dan materi rilis mencantumkan “Powered by Poly Haven”. |
| [Sketchfab](https://sketchfab.com/feed) | Per model; akun/API dan atribusi mungkin diperlukan | Unduh hanya jika lisensi mengizinkan. Taruh di `web/public/assets/sketchfab/` dan catat kredit. |
| [SpacetimeDB](https://spacetimedb.com/home) | Layanan dan ketentuan SpacetimeDB | Backend multiplayer opsional; tanpa URI/module game tetap lokal. |

Rincian path, status, serta aturan kredit ada di [ASSETS.md](ASSETS.md). Unduh sampel KayKit CC0 dengan `npm run fetch:assets` dari folder `web`. Verifikasi file lokal dengan `npm run verify:assets`.

## Prasyarat

- Windows 11, PowerShell 7, Git, Node.js 20+ dan npm.
- Rust stable, target `wasm32-unknown-unknown`, dan `wasm-pack` 0.15+.
- Pengembangan SpacetimeDB hanya perlu CLI dan instance lokal/cloud secara terpisah.

## Instalasi dan menjalankan

```powershell
rustup target add wasm32-unknown-unknown
cargo install wasm-pack
cd web
npm install
npm run fetch:assets
npm run build:wasm
npm run dev
```

Vite menampilkan alamat lokal. Untuk perangkat lain di jaringan, HTTP pada alamat `192.168.x.x` akan ditandai browser sebagai “Not secure” karena koneksi tidak dienkripsi; gunakan `localhost` untuk pengembangan lokal atau siapkan HTTPS pada proxy/dev server untuk akses LAN. Build produksi: `npm run build`. Pemeriksaan Rust: `cargo test -p loka-aksara-core`. Hasil WASM berada di `web/src/wasm/` dan dibangun ulang otomatis hanya saat menjalankan `build:wasm`.

## Kontrol

- `WASD` / tombol panah atau analog virtual: bergerak; `Shift` / tombol **Lari**: sprint.
- `Spasi` / tombol **Lompat**: melompat; `E` / **Interaksi**: bicara atau belajar.
- **Aksi utama**: ayunan animasi; **Petunjuk**: arahkan ke pos terdekat.
- Seret layar untuk mengarahkan kamera; roda tetikus untuk zoom; tekan `Esc` untuk menu jeda.
- Saat kuis, tombol `1`–`4` memilih jawaban dan `Enter` lanjut.

## Multiplayer opsional

Mode baku memakai save lokal. Untuk menyiapkan backend, isi `VITE_SPACETIMEDB_URI` dan `VITE_SPACETIMEDB_MODULE` di salinan lokal `.env.example` bernama `.env.local`; jangan commit token/secret. Modul dasar ada di `spacetimedb/`. CLI Windows dapat dipasang dengan `iwr https://windows.spacetimedb.com -useb | iex`; alternatifnya jalankan image `clockworklabs/spacetime` melalui Docker sesuai dokumentasi SpacetimeDB. Setelah memasang CLI, jalankan `spacetime login`, lalu terbitkan modul dengan `spacetime publish loka-aksara`. Setelah modul dipublikasikan, hasilkan binding dengan `pwsh -File scripts/generate-spacetimedb-bindings.ps1` (atau `spacetime generate --lang typescript --out-dir web/src/module_bindings --module-path spacetimedb`). Deploy tidak dijalankan otomatis; sinkronisasi tetap nonaktif tanpa konfigurasi URI/module.

## Versi, commit, CI, dan rilis

Versi UI dibaca Vite dari `web/package.json` melalui `__APP_VERSION__`. Conventional Commits menggerakkan Release Please: `fix:` patch, `feat:` minor, `feat!:` atau `BREAKING CHANGE:` major. Setelah Release PR digabung, GitHub membuat tag/rilis; workflow rilis membangun WASM dan web lalu mengunggah ZIP `dist`.

Jalankan commit terverifikasi dan push ke branch aktif:

```powershell
pwsh -File scripts/auto-commit.ps1 -Message "feat: ringkasan perubahan"
```

Watcher bersifat mati secara baku dan hanya berjalan bila diminta: `pwsh -File scripts/watch-auto-commit.ps1`. Skrip commit memeriksa file sensitif, arsip besar, tes Rust, WASM jika core berubah, TypeScript, build web, dan manifest aset sebelum commit/push.

Untuk mengizinkan rilis otomatis, buka **Settings > Actions > General > Workflow permissions**, pilih **Read and write permissions**, lalu centang **Allow GitHub Actions to create and approve pull requests**. Kontribusi sebaiknya memakai fork/branch dan pull request dengan Conventional Commit, tes lulus, serta kredit/lisensi aset disertakan.

Ringkasan About yang bisa diterapkan setelah autentikasi GitHub tersedia:

```powershell
gh repo edit mykhrll/loka-aksara --description "Loka Aksara — Game edukasi RPG 3D berbasis Rust/WASM, TypeScript, dan Three.js dengan peta interaktif, kuis Nusantara, pipeline aset 3D (KayKit/Kenney/Quaternius/VRM/Poly Haven), serta dukungan opsional SpacetimeDB." --add-topic loka-aksara --add-topic rust --add-topic webassembly --add-topic threejs --add-topic typescript --add-topic vite --add-topic 3d-game --add-topic educational-game --add-topic rpg --add-topic spacetimedb --add-topic godot --add-topic nusantara
```

## Kredit dan lisensi

Kode proyek memakai MIT (`LICENSE`). Aset pihak ketiga mempertahankan lisensi dan kredit masing-masing; jangan menganggap semua model Sketchfab/VRoid/Mixamo bebas redistribusi. Raw ZIP/Blender tidak disimpan di Git. Proyek Godot tetap opsional; pengguna tidak perlu mengubahnya untuk memainkan game.
