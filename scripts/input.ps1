param([Parameter(Mandatory)][string]$Id,[string]$Brief,[string]$Srt,[Parameter(Mandatory)][string]$Zip)
$ErrorActionPreference='Stop'
if(!$env:UPWISE_PARENT_CHECKED){
  node (Join-Path $PSScriptRoot 'update.mjs') --entry
  if($LASTEXITCODE -eq 42){
    & $PSCommandPath @PSBoundParameters
    exit $LASTEXITCODE
  }
  if($LASTEXITCODE -ne 0){throw 'Pemeriksaan versi gagal. ZIP belum diproses.'}
}
Set-Location (Split-Path $PSScriptRoot)
if($Id -cnotmatch '^\d{4}-\d\d-\d\d-\d\d-[a-z0-9]+(-[a-z0-9]+)*$'){throw 'ID tidak valid'}
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive=[IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Zip).Path)
if((!$Brief) -ne (!$Srt)){throw 'Berikan Brief dan Srt bersama'}
$temp=$null
$inline=!$Brief
if(!$inline){$source=(Get-FileHash -LiteralPath $Srt).Hash}
$items=@{}
$total=0
try{
  foreach($entry in $archive.Entries){
    $name=$entry.Name
    if(!$name){continue}
    if($entry.FullName -match '(^[/\\]|[:\\]|(^|/)\.\.(/|$))' -or $name -notmatch '^[a-z0-9_-]+\.(png|jpe?g|mp4|md|srt|txt)$' -or $name -match '^(con|prn|aux|nul|com\d|lpt\d)\.'){throw "Entri ZIP tidak didukung $name"}
    $total+=$entry.Length
    if($total -gt 2GB){throw 'Periksa ukuran arsip secara manual'}
    $stream=$entry.Open()
    try{$hash=(Get-FileHash -InputStream $stream).Hash}finally{$stream.Dispose()}
    if(!$inline -and $name -like '*.md'){if($hash -ne (Get-FileHash -LiteralPath $Brief).Hash){throw 'Brief berbeda'};continue}
    if(!$inline -and $name -like '*.srt'){if($hash -ne $source){throw 'SRT di ZIP berbeda'};continue}
    if($name -like '*.txt' -and $name -ne 'broll-prompts.txt'){throw "Periksa $name"}
    if($items.ContainsKey($name)){throw "Nama ganda $name"}
    $items[$name]=@{entry=$entry;hash=$hash}
  }
  if($inline){
    $temp=[IO.Directory]::CreateTempSubdirectory('konten-').FullName
    foreach($ext in 'md','srt'){
      $found=@($items.Keys | Where-Object {$_ -like "*.$ext"})
      if($found.Count -ne 1){throw "Perlu tepat satu .$ext"}
      $dest=Join-Path $temp "input.$ext"
      [IO.Compression.ZipFileExtensions]::ExtractToFile($items[$found[0]].entry,$dest,$false)
      $items.Remove($found[0])
      if($ext -eq 'md'){$Brief=$dest}else{$Srt=$dest}
    }
  }
  node scripts/konten.mjs $Id $Brief $Srt | Out-Null
  if($LASTEXITCODE){throw 'Validasi input gagal'}
  $base=Join-Path (Get-Location) "contents/$Id/input"
  foreach($name in $items.Keys){
    $dest=if($name -eq 'broll-prompts.txt'){Join-Path $base $name}else{Join-Path $base "assets/$name"}
    if(Test-Path -LiteralPath $dest){
      if((Get-Item -LiteralPath $dest).LinkType -or (Get-FileHash -LiteralPath $dest).Hash -ne $items[$name].hash){throw "Berkas sudah ada dan berbeda $name"}
      continue
    }
    [IO.Compression.ZipFileExtensions]::ExtractToFile($items[$name].entry,$dest,$false)
  }
}finally{
  $archive.Dispose()
  if($temp){foreach($n in "input.md","input.srt"){Remove-Item -LiteralPath (Join-Path $temp $n) -ErrorAction SilentlyContinue};[IO.Directory]::Delete($temp)}
}
node scripts/konten.mjs $Id
exit $LASTEXITCODE
