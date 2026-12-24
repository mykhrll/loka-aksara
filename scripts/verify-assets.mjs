import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../web/public/assets');
const manifest = JSON.parse(await readFile(path.join(root, 'manifest.json'), 'utf8'));
const allowed = new Set(['.glb', '.gltf', '.bin', '.vrm', '.vrma', '.png', '.jpg', '.jpeg', '.webp', '.hdr', '.exr', '.json', '.txt', '.gitkeep']);
const errors = [];
async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (entry.name === '.gitkeep') continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(file);
    else {
      const size = (await stat(file)).size;
      if (!allowed.has(path.extname(entry.name).toLowerCase())) errors.push(`Format tidak didukung: ${file}`);
      if (size === 0 || size > 100 * 1024 * 1024) errors.push(`Ukuran berkas tidak wajar (0 atau >100 MB): ${file}`);
      const ext = path.extname(entry.name).toLowerCase();
      if (['.glb', '.vrm', '.vrma'].includes(ext)) {
        const header = await readFile(file, { encoding: null, flag: 'r' }).then((b) => b.subarray(0, 4).toString('ascii')).catch(() => '');
        if (header !== 'glTF') errors.push(`Header GLB/VRM/VRMA tidak valid: ${file}`);
      }
      if (ext === '.png') {
        const header = await readFile(file).then((b) => b.subarray(0, 8).toString('hex')).catch(() => '');
        if (header !== '89504e470d0a1a0a') errors.push(`Header PNG tidak valid: ${file}`);
      }
      if (ext === '.hdr') {
        const header = await readFile(file, { encoding: null }).then((b) => b.subarray(0, 10).toString('ascii')).catch(() => '');
        if (!header.startsWith('#?RADIANCE') && !header.startsWith('#?RGBE')) errors.push(`Header HDR tidak valid: ${file}`);
      }
      if (path.extname(entry.name).toLowerCase() === '.gltf') {
        try {
          const model = JSON.parse(await readFile(file, 'utf8'));
          for (const uri of [...(model.buffers ?? []), ...(model.images ?? [])].map((x) => x.uri).filter(Boolean)) {
            if (/^(https?:|data:)/i.test(uri)) continue;
            const linked = path.resolve(path.dirname(file), uri);
            if (!linked.startsWith(root) || !(await stat(linked).catch(() => null))) errors.push(`Referensi glTF hilang/keluar folder: ${file} -> ${uri}`);
          }
        } catch { errors.push(`JSON glTF tidak valid: ${file}`); }
      }
    }
  }
}
await walk(root);
for (const asset of manifest.assets) console.log(`${asset.status.padEnd(21)} ${asset.id}`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('Pemeriksaan aset lokal berhasil.');
