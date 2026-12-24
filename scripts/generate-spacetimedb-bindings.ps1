param()
$ErrorActionPreference = 'Stop'
if (-not (Get-Command spacetime -ErrorAction SilentlyContinue)) {
  throw 'CLI spacetime tidak ditemukan. Pasang dengan: iwr https://windows.spacetimedb.com -useb | iex'
}
$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
  spacetime generate --lang typescript --out-dir web/src/module_bindings --module-path spacetimedb
  if ($LASTEXITCODE -ne 0) { throw 'Pembuatan binding TypeScript gagal.' }
} finally { Pop-Location }
