# Memasang aset karakter dan animasi

## Model

Taruh aset pada folder di `ASSETS.md`, lalu jalankan `cd web; npm run verify:assets`. Loader mendukung dunia GLB, contoh bangunan glTF, avatar VRM, dan berkas VRMA. Untuk VRoid Hub, cek izin unduh, distribusi, modifikasi, dan kredit pada setiap kreator sebelum memakai model.

## Mixamo FBX ke GLB/VRMA

1. Unduh animasi dari Mixamo hanya dengan akun yang berhak. Pilih **Without Skin** untuk animasi yang dipasang pada rig milik sendiri; ekspor FBX dengan frame rate dan pose yang konsisten.
2. Impor FBX di Blender. Cocokkan nama/tulang humanoid ke rig VRM/VRoid (retarget memakai add-on yang kamu pilih), lalu periksa pose awal/akhir dan root motion.
3. Untuk glTF, ekspor **glTF Binary (.glb)** dengan mesh/armature dan animasi yang dibutuhkan. Simpan konversi di `web/public/assets/animations/mixamo/`.
4. Untuk avatar VRM, gunakan alat konversi VRM Animation yang kompatibel untuk membuat `.vrma`, lalu namai `idle.vrma`, `walk.vrma`, `run.vrma`, `jump.vrma`, `attack.vrma`, atau `interact.vrma` dan taruh di `web/public/animations/vrma/`.
5. Uji lisensi sumber, skala, orientasi, retarget, dan fallback di browser. Jangan mendistribusikan ulang paket Mixamo/VRoid jika izin tidak mengizinkannya.

Konversi FBX bukan jaminan pemetaan tulang otomatis. Periksa hasil animasi dengan avatar target sebelum memasukkan aset ke rilis.
