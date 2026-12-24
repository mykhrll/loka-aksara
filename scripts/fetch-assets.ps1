param([switch]$Force)
$ErrorActionPreference = 'Stop'
$root = Join-Path $PSScriptRoot '..\web\public\assets'
$modelDir = Join-Path $root 'env\medieval'
New-Item -ItemType Directory -Force -Path $modelDir | Out-Null
$base = 'https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0/main/addons/kaykit_medieval_hexagon_pack/Assets/gltf/buildings/blue'
$files = @('building_home_A_blue.gltf', 'building_home_A_blue.bin', 'hexagons_medieval.png')
try {
  foreach ($file in $files) {
    $target = Join-Path $modelDir $file
    if ((Test-Path -LiteralPath $target) -and -not $Force) { Write-Host "Sudah ada: $target"; continue }
    Invoke-WebRequest -Uri "$base/$file" -OutFile $target -MaximumRedirection 3
    if ((Get-Item -LiteralPath $target).Length -lt 100) { Remove-Item -LiteralPath $target; throw "Berkas unduhan terlalu kecil: $file" }
    Write-Host "Terpasang: $file"
  }
  $licenseUrl = 'https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0/main/LICENSE.txt'
  Invoke-WebRequest -Uri $licenseUrl -OutFile (Join-Path $modelDir 'LICENSE.txt') -MaximumRedirection 3
  $characterDir = Join-Path $root 'characters\kaykit'
  New-Item -ItemType Directory -Force -Path $characterDir | Out-Null
  $characterUrl = 'https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0/main/addons/kaykit_character_pack_adventures/Characters/gltf/Mage.glb'
  $characterPath = Join-Path $characterDir 'Mage.glb'
  if ($Force -or -not (Test-Path -LiteralPath $characterPath)) {
    Invoke-WebRequest -Uri $characterUrl -OutFile $characterPath -MaximumRedirection 3
    $stream = [IO.File]::OpenRead($characterPath); try { $header = New-Object byte[] 4; [void]$stream.Read($header, 0, 4) } finally { $stream.Dispose() }
    if ((Get-Item -LiteralPath $characterPath).Length -lt 100000 -or [Text.Encoding]::ASCII.GetString($header) -ne 'glTF') { Remove-Item -LiteralPath $characterPath -ErrorAction SilentlyContinue; throw 'Model KayKit Adventurers tidak valid.' }
  }
  Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0/main/LICENSE.txt' -OutFile (Join-Path $characterDir 'LICENSE.txt') -MaximumRedirection 3
  Write-Host 'Karakter KayKit Adventurers CC0 berhasil diunduh dari mirror resmi.'
  Write-Host 'Sampel CC0 KayKit berhasil diunduh dari mirror resmi.'
  $hdriDir = Join-Path $root 'hdri'
  New-Item -ItemType Directory -Force -Path $hdriDir | Out-Null
  $headers = @{ 'User-Agent' = 'LokaAksara/0.1.0 (https://github.com/mykhrll/loka-aksara; edukasi 3D)' }
  $filesApi = Invoke-RestMethod -Uri 'https://api.polyhaven.com/files/autumn_field' -Headers $headers
  $hdri = $filesApi.hdri.'1k'.hdr
  if ($hdri.size -gt 10MB) { throw 'HDRI yang dipilih melewati batas sampel 10 MB.' }
  $hdriPath = Join-Path $hdriDir 'environment.hdr'
  if ($Force -or -not (Test-Path -LiteralPath $hdriPath)) {
    Invoke-WebRequest -Uri $hdri.url -Headers $headers -OutFile $hdriPath -MaximumRedirection 3
    if ((Get-Item -LiteralPath $hdriPath).Length -ne $hdri.size) { Remove-Item -LiteralPath $hdriPath; throw 'Ukuran unduhan HDRI tidak cocok dengan metadata API.' }
    if ((Get-FileHash -LiteralPath $hdriPath -Algorithm MD5).Hash.ToLowerInvariant() -ne $hdri.md5) { Remove-Item -LiteralPath $hdriPath; throw 'Checksum unduhan HDRI tidak cocok dengan metadata API.' }
  }
  Set-Content -LiteralPath (Join-Path $hdriDir 'CREDIT.txt') -Value 'HDRI autumn_field (1K), Poly Haven, CC0. Sumber API: https://api.polyhaven.com/files/autumn_field. API dipakai dengan User-Agent LokaAksara.'
  Write-Host 'HDRI Poly Haven 1K berhasil diunduh dari API resmi (CC0).'
} catch {
  Write-Warning "Unduhan aset otomatis gagal: $($_.Exception.Message). Fallback prosedural tetap aktif. Jalankan ulang npm run fetch:assets saat jaringan tersedia."
  exit 1
}
