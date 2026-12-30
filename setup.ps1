# Compatible with Windows PowerShell 5.1 and pwsh
param([switch]$VerifyOnly)
$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
function Update-ToolPath {
  $env:Path = @([Environment]::GetEnvironmentVariable('Path','Machine'),[Environment]::GetEnvironmentVariable('Path','User'),$env:Path) -join ';'
}
function Install-Tool([string]$Package) {
  if ($VerifyOnly) { throw "Belum tersedia: $Package" }
  if (!(Get-Command winget.exe -ErrorAction SilentlyContinue)) { throw "Codex perlu memasang $Package dari sumber resmi. Winget tidak tersedia." }
  & winget.exe install --exact --id $Package --source winget --silent --disable-interactivity --accept-source-agreements --accept-package-agreements
  if ($LASTEXITCODE -ne 0) { throw "Instalasi $Package gagal ($LASTEXITCODE). Periksa izin atau versi yang terpasang." }
  Update-ToolPath
}
if (!(Get-Command git.exe -ErrorAction SilentlyContinue)) { Install-Tool 'Git.Git' }
if (!(Get-Command node.exe -ErrorAction SilentlyContinue) -or !(Get-Command npm.cmd -ErrorAction SilentlyContinue)) { Install-Tool 'OpenJS.NodeJS.LTS' }
if ([version](node.exe -p "process.versions.node") -lt [version]'22.18.0') { Install-Tool 'OpenJS.NodeJS.LTS' }
if (!(Get-Command pwsh.exe -ErrorAction SilentlyContinue)) { Install-Tool 'Microsoft.PowerShell' }
if (!(Get-Command ffmpeg.exe -ErrorAction SilentlyContinue) -or !(Get-Command ffprobe.exe -ErrorAction SilentlyContinue)) { Install-Tool 'Gyan.FFmpeg' }
$chrome = @($env:ProgramFiles,${env:ProgramFiles(x86)},$env:LOCALAPPDATA) | Where-Object { $_ -and (Test-Path -LiteralPath (Join-Path $_ 'Google\Chrome\Application\chrome.exe')) }
if (!$env:REEL_CHROME -and !$chrome) { Install-Tool 'Google.Chrome' }
if ($VerifyOnly) { & node.exe scripts/doctor.mjs }
else { & node.exe scripts/device.mjs }
exit $LASTEXITCODE
