param([int]$DebounceSeconds = 20)
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$watcher = [System.IO.FileSystemWatcher]::new($root)
$watcher.IncludeSubdirectories = $true
$watcher.EnableRaisingEvents = $true
$last = [datetime]::UtcNow
$dirty = $false
$handler = {
  if ($Event.SourceEventArgs.FullPath -notmatch '[\\/](\.git|node_modules|dist|target)[\\/]') {
    $script:last = [datetime]::UtcNow
    $script:dirty = $true
  }
}
$watcher.add_Changed($handler); $watcher.add_Created($handler); $watcher.add_Deleted($handler); $watcher.add_Renamed($handler)
Write-Host "Pemantau aktif. Commit berjalan setelah $DebounceSeconds detik tanpa perubahan. Tekan Ctrl+C untuk berhenti."
while ($true) {
  Start-Sleep -Seconds 2
  if ($dirty -and ([datetime]::UtcNow - $last).TotalSeconds -ge $DebounceSeconds) {
    $dirty = $false
    $last = [datetime]::UtcNow
    & (Join-Path $PSScriptRoot 'auto-commit.ps1') -Message 'chore: simpan perubahan otomatis'
  }
}
