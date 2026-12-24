# Aturan Kerja Loka Aksara

## Bahasa dan arsitektur
- Teks game, materi, panduan, dokumentasi, dan laporan memakai Bahasa Indonesia. Identifier teknis memakai bahasa Inggris.
- `core-wasm/` berisi state dan logika Rust tanpa DOM, Three.js, atau akses jaringan. Uji dengan `cargo test -p loka-aksara-core`.
- `web/` berisi TypeScript/Vite dan rendering Three.js; Rapier dimuat dinamis agar tidak menambah beban layar awal.
- `spacetimedb/` adalah modul server opsional dan jangan dimasukkan ke Cargo workspace utama tanpa keputusan eksplisit.
- Offline/localStorage adalah mode baku; URI/module SpacetimeDB hanya mengaktifkan percobaan koneksi.
- `level-editor/` opsional. Jangan menghapus, memindah, atau mengubah file proyek Godot yang ada.
- Gunakan fallback prosedural. Jangan membuat berkas biner tiruan atau memasukkan raw ZIP/Blend ke Git.

## Perintah pemeriksaan
- `cargo test -p loka-aksara-core`
- `cd web; npm install`
- `cd web; npm run fetch:assets` (mengambil sampel CC0 resmi, opsional)
- `cd web; npm run build:wasm`
- `cd web; npx tsc --noEmit`
- `cd web; npm run build`
- `cd web; npm run verify:assets`

## Versi, aset, dan rilis
- Conventional Commits menjadi dasar Release Please: `fix:` patch, `feat:` minor, dan `feat!:`/`BREAKING CHANGE:` major.
- Vite menyisipkan versi `web/package.json` sebagai `__APP_VERSION__`.
- Cantumkan sumber, lisensi, atribusi, dan path aset di `ASSETS.md` serta manifest JSON.
- Workflow CI harus tetap memverifikasi Rust, WASM, TypeScript, Vite, dan aset.

## Kebijakan Git
- Setelah perubahan kode selesai dan seluruh pemeriksaan lulus, jalankan `scripts/auto-commit.ps1` dengan pesan Conventional Commit lalu push otomatis ke branch aktif. Skrip menolak secret dan aset mentah/besar.
- Watcher `scripts/watch-auto-commit.ps1` mati secara baku dan hanya dijalankan bila diminta.
- Jika identitas commit, autentikasi, branch, atau remote menghalangi push, jangan mengarang hasil; jelaskan yang gagal dan langkah koreksi.
- Jangan menghapus `.git` sampai commit sudah terverifikasi berada di GitHub dan pengguna secara eksplisit meminta penghapusan tersebut.
