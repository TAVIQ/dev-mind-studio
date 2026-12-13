$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot '..')
npm.cmd ci
if ($LASTEXITCODE) { exit $LASTEXITCODE }
npm.cmd run build:win
if ($LASTEXITCODE) { exit $LASTEXITCODE }
Get-ChildItem dist-electron/*.exe | Get-FileHash -Algorithm SHA256
