# Ekspor Godot (opsional)

Kamu tidak perlu menyunting Godot untuk menjalankan Loka Aksara. Paket aset gratis yang diunduh otomatis dan dunia fallback prosedural sudah dipakai tanpa langkah ini.

Jika kelak ingin memakai level buatan sendiri, buka proyek dengan Godot 4.8-stable, gunakan `StandardMaterial3D`, pertahankan skala `1 unit = 1 meter`, lalu pilih **Scene > Export As > glTF 2.0 Scene** dan ekspor ke `web/public/models/world.glb`. Shader khusus Godot dapat berbeda saat dibuka di glTF/Three.js. Jika aset gagal dimuat, fallback prosedural tetap tersedia.
