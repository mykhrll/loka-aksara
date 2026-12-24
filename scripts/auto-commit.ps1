param([string]$Message = 'feat: tingkatkan petualangan Loka Aksara')
$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $repo
if (-not (git status --porcelain)) { throw 'Tidak ada perubahan untuk di-commit.' }
git add -A
$paths = @(git diff --cached --name-only)
$blocked = @($paths | Where-Object { $_ -notmatch '(^|/)\.env\.example$' -and (($_ -match '(^|/)(\.env($|\.)|secrets?\.|credentials?|token|.*\.pem$|.*\.p12$|.*\.key$)') -or $_ -match '(^|/)raw-assets/' -or $_ -match '\.(zip|blend)$') })
if ($blocked.Count) { git reset --quiet; throw "Stage dibatalkan; temuan file terlarang: $($blocked -join ', ')" }
foreach ($path in $paths) {
  $stagedSize = git cat-file -s ":$path" 2>$null
  if ($LASTEXITCODE -eq 0 -and [int64]$stagedSize -gt 25MB) { git reset --quiet; throw "Stage dibatalkan; berkas lebih dari 25 MB: $path" }
}

cargo test -p loka-aksara-core
if ($LASTEXITCODE -ne 0) { git reset --quiet; throw 'Tes Rust gagal; commit dibatalkan.' }
$rustChanged = @($paths | Where-Object { $_ -match '^(core-wasm|Cargo\.toml|Cargo\.lock)/?' }).Count -gt 0
Push-Location (Join-Path $repo 'web')
try {
  if ($rustChanged) { npm run build:wasm; if ($LASTEXITCODE -ne 0) { git reset --quiet; throw 'Build WASM gagal; commit dibatalkan.' } }
  npx tsc --noEmit; if ($LASTEXITCODE -ne 0) { git reset --quiet; throw 'TypeScript gagal; commit dibatalkan.' }
  npm run build; if ($LASTEXITCODE -ne 0) { git reset --quiet; throw 'Build web gagal; commit dibatalkan.' }
} finally { Pop-Location }
node scripts/verify-assets.mjs
if ($LASTEXITCODE -ne 0) { git reset --quiet; throw 'Verifikasi aset gagal; commit dibatalkan.' }
if ($Message -notmatch '^(feat|fix|docs|chore|perf|refactor)(\([^)]+\))?!?: .+') { throw 'Gunakan pesan Conventional Commits, misalnya: feat: ringkasan perubahan' }
git commit -m $Message
if ($LASTEXITCODE -ne 0) { throw 'Commit gagal.' }
$branch = (git branch --show-current).Trim()
if (-not (git remote get-url origin 2>$null)) { Write-Warning 'Commit lokal selesai, tetapi remote origin belum dikonfigurasi; push dilewati.'; exit 0 }
git push -u origin $branch
if ($LASTEXITCODE -ne 0) { throw "Commit lokal berhasil, tetapi push ke origin/$branch gagal. Jalankan git push -u origin $branch setelah autentikasi diperbaiki." }
