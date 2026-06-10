param(
  [int]$Port = 4000
)

$connections = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if (-not $connections) {
  Write-Host "Port $Port is free"
  exit 0
}

$pids = $connections.OwningProcess | Sort-Object -Unique
foreach ($processId in $pids) {
  Write-Host "Stopping process $processId on port $Port"
  Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
}

Start-Sleep -Seconds 1
Write-Host "Port $Port cleared"
