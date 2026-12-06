param(
  [Parameter(Mandatory = $true)][string]$BackendUrl,
  [Parameter(Mandatory = $true)][string]$StoreUrl,
  [Parameter(Mandatory = $true)][string]$AdminUrl
)

$ErrorActionPreference = "Stop"

$modules = @(
  @{ Name = "backend"; Url = $BackendUrl },
  @{ Name = "store";   Url = $StoreUrl },
  @{ Name = "admin";   Url = $AdminUrl }
)

foreach ($m in $modules) {
  Write-Host "Enlazando y subiendo $($m.Name) -> $($m.Url)..."
  $hasOrigin = git -C $m.Name remote 2>$null | Where-Object { $_ -eq "origin" }
  if ($hasOrigin) {
    git -C $m.Name remote set-url origin $m.Url
  } else {
    git -C $m.Name remote add origin $m.Url
  }
  git -C $m.Name push -u origin main
}

if (-not (Test-Path ".gitmodules")) {
  $gitmodulesContent = @"
[submodule "backend"]
	path = backend
	url = $BackendUrl
[submodule "store"]
	path = store
	url = $StoreUrl
[submodule "admin"]
	path = admin
	url = $AdminUrl
"@
  Set-Content -Path ".gitmodules" -Value $gitmodulesContent -Encoding UTF8
}

git add .gitmodules backend store admin
Write-Host "Listo. Revisa 'git status' y haz commit en el repositorio padre."
