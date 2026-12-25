import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../web/public/assets');
const manifest = JSON.parse(await readFile(path.join(root, 'manifest.json'), 'utf8'));
const allowed = new Set(['.glb', '.gltf', '.bin', '.fbx', '.vrm', '.vrma', '.png', '.jpg', '.jpeg', '.webp', '.hdr', '.exr', '.json', '.txt', '.gitkeep']);
const errors = [];async function checkReferences(file, model, kind) {
  for (const uri of [...(model.buffers ?? []), ...(model.images ?? [])].map((item) => item.uri).filter(Boolean)) {
    if (/^(https?:|data:)/i.test(uri)) continue;
    const linked = path.resolve(path.dirname(file), decodeURIComponent(uri));
    if (!linked.startsWith(root) || !(await stat(linked).catch(() => null))) errors.push(`Referensi ${kind} hilang/keluar folder: ${file} -> ${uri}`);
  }
}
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
        const buffer = await readFile(file).catch(() => null);
        const header = buffer?.subarray(0, 4).toString('ascii') ?? '';
        if (header !== 'glTF') errors.push(`Header GLB/VRM/VRMA tidak valid: ${file}`);
        if (ext === '.glb' && buffer) {
          try {
            if (buffer.length < 20 || buffer.readUInt32LE(8) !== buffer.length || buffer.readUInt32LE(16) !== 0x4e4f534a) throw new Error('chunk JSON GLB tidak valid');
            const model = JSON.parse(buffer.subarray(20, 20 + buffer.readUInt32LE(12)).toString('utf8'));
            await checkReferences(file, model, 'GLB');
          } catch { errors.push(`JSON atau referensi GLB tidak valid: ${file}`); }
        }
      }
      if (ext === '.png') {
        const header = await readFile(file).then((b) => b.subarray(0, 8).toString('hex')).catch(() => '');
        if (header !== '89504e470d0a1a0a') errors.push(`Header PNG tidak valid: ${file}`);
      }
      if (ext === '.fbx') {
        const header = await readFile(file, { encoding: null }).then((b) => b.subarray(0, 23).toString('ascii')).catch(() => '');
        if (!header.startsWith('Kaydara FBX Binary')) errors.push(`Header FBX biner tidak valid: ${file}`);
      }
      if (ext === '.hdr') {
        const header = await readFile(file, { encoding: null }).then((b) => b.subarray(0, 10).toString('ascii')).catch(() => '');
        if (!header.startsWith('#?RADIANCE') && !header.startsWith('#?RGBE')) errors.push(`Header HDR tidak valid: ${file}`);
      }
      if (ext === '.gltf') {
        try { await checkReferences(file, JSON.parse(await readFile(file, 'utf8')), 'glTF'); }
        catch { errors.push(`JSON glTF tidak valid: ${file}`); }
      }
    }
  }
}
await walk(root);
for (const asset of manifest.assets) console.log(`${asset.status.padEnd(21)} ${asset.id}`);
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log('Pemeriksaan aset lokal berhasil.');
