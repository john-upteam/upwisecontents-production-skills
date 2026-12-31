param([Parameter(Mandatory)][string]$Id,[Parameter(Mandatory)][string]$Zip,[switch]$CheckOnly,[string]$Style)
$ErrorActionPreference='Stop'
node (Join-Path $PSScriptRoot 'update.mjs') --entry
if($LASTEXITCODE -eq 42){
  & $PSCommandPath @PSBoundParameters
  exit $LASTEXITCODE
}
if($LASTEXITCODE -ne 0){throw 'Pemeriksaan versi gagal. ZIP belum diproses.'}
node (Join-Path $PSScriptRoot 'stickman/director.mjs') sync
if($LASTEXITCODE -ne 0){throw 'Periksa pembaruan DoorlessAI sebelum membaca ZIP.'}
$source=(Resolve-Path -LiteralPath $Zip).Path
Set-Location (Split-Path $PSScriptRoot)
if($Id -cnotmatch '^\d{4}-\d\d-\d\d-\d\d-[a-z0-9]+(-[a-z0-9]+)*$'){throw 'ID tidak valid'}
$base="contents/$Id"
if(!$CheckOnly -and (Test-Path -LiteralPath $base)){throw 'ID sudah ada. Gunakan ID baru atau -CheckOnly.'}
$archive=[IO.Compression.ZipFile]::OpenRead($source)
$parts=@{}
try {
 foreach($entry in $archive.Entries){
  $name=$entry.FullName
  if($entry.Length -gt 4MB -or $name -cnotmatch '^(brief\.md|voice\.srt|(?:director|characters|scene-layout|animation-timeline|stroke-plan|camera-plan|audio-plan|render-config)\.json|konten-ig-stickman-[a-z0-9-]+\.(md|srt)|storyboard\.json|asset-manifest\.json|prompts-stickman\.txt)$' -or $parts.ContainsKey($name) -or $parts.Count -ge 12){throw "Periksa entri $name"}
  $reader=[IO.StreamReader]::new($entry.Open())
  try{$parts[$name]=$reader.ReadToEnd()}finally{$reader.Dispose()}
 }
 $md=@($parts.Keys|Where-Object {$_ -like '*.md'})
 if($md.Count -ne 1){throw 'Harus ada satu brief'}
 $md=$md[0]
 $srt=if($md -ceq 'brief.md'){'voice.srt'}else{[IO.Path]::ChangeExtension($md,'srt')}
 if(!$parts[$srt]){throw 'Perlu SRT dengan nama dasar yang sama'}
 $v2=$parts.ContainsKey('director.json')
 $extra=@('director','characters','scene-layout','animation-timeline','stroke-plan','camera-plan','audio-plan','render-config')
 if($v2){
   if($parts.Count -ne 12 -or $md -cne 'brief.md' -or $srt -cne 'voice.srt'){throw 'Periksa 12 file AGY v2'}
   $package=@{}
   foreach($k in $extra){
     if(!$parts.ContainsKey("$k.json")){throw "AGY v2 kurang $k"}
     $package[$k]=$parts["$k.json"]|ConvertFrom-Json -NoEnumerate
   }
 }elseif($md -ceq 'brief.md' -or ($parts.Keys|Where-Object {$_ -notin @($md,$srt,'asset-manifest.json','storyboard.json','prompts-stickman.txt')})){throw 'Paket AGY tidak lengkap'}
 $story=$parts['storyboard.json']|ConvertFrom-Json
 $manifest=$parts['asset-manifest.json']|ConvertFrom-Json
 if($story.mode -ne 'plan-only' -or $story.schemaVersion -ne '1.0.0' -or $story.episodeSlug -ne $manifest.episodeSlug -or $story.multiVoice -or $story.voiceId -notmatch '^[0-9a-f]{32}$' -or $story.fps -ne 30 -or !$story.scenes.Count){throw 'Periksa versi, format, episode atau suara. Hanya plan-only satu suara.'}
 if($null -ne $story.visualDirection -and ($Style -or $v2 -or $story.catalogVersion.animations -ne '1.1.0')){throw 'visualDirection hanya untuk Mapper 1.1.0 tanpa override Director'}
 $isLibrary=$story.catalogVersion.animations -in @('1.0.0','1.1.0')
 if($v2 -and (!$isLibrary -or ($Style -and $Style -ne $story.director.style))){throw 'Gaya v2 sudah ditetapkan AGY. Sesuaikan paket terlebih dahulu.'}
 if($isLibrary){
  $OutputEncoding=[Text.UTF8Encoding]::new($false)
  $payload=@{book=$story;manifest=$manifest;srt=$parts[$srt]}
  if($v2){$payload.v2=$package}
  $payload|ConvertTo-Json -Depth 60 -Compress|node scripts/stickman/validate.mjs
  if($LASTEXITCODE){throw 'Perbaiki mapper AGY'}
 }elseif($story.catalogVersion.animations -ne '0.0.0-stub'){throw 'Versi katalog tidak dikenal'}
 if(!$Style){$Style=$story.director.style}
 if($Style){
   $Style=$Style.ToUpperInvariant()
   if(!$isLibrary -or $Style -cnotmatch '^(A([1-9]|10)|B([1-9]|1[0-5]))$' -or ($Style -eq 'B12' -and $story.duration -gt 120)){throw 'Periksa gaya, versi dan durasi'}
   Write-Output "Director $Style"
 }
 $components=(Get-Content config/remotion-assets.json -Raw|ConvertFrom-Json -AsHashtable).components
 $cursor=0
 $rows=foreach($sc in $story.scenes){
  $c=$sc.financialComponent
  if($sc.start -ne $cursor -or $sc.end -le $cursor -or $sc.id -notmatch '^scene-\d+$' -or !$components.ContainsKey($c.id) -or $components[$c.id].component -ne $c.name -or $components[$c.id].format -ne $c.format){throw "Pemetaan $($sc.id) tidak cocok"}
  foreach($ref in $sc.assetRefs){if($ref -notin $manifest.assets.id){throw "Referensi aset tidak ditemukan $ref"}}
  $cursor=$sc.end
  $label=$sc.id.Substring(6)+' ('+([string]$sc.start)+'–'+([string]$sc.end)+'s)'
  $columns=@($label,'Grafis',$(if($isLibrary){$sc.overlay.title}else{$sc.actions[0].startAction}),($c.id+' '+$c.name),$c.format,$sc.overlay.onScreenText,$sc.camera.movement)
  if($columns.Count -ne 7 -or ($columns|Where-Object {[string]::IsNullOrWhiteSpace($_)}|Measure-Object).Count){throw "Data tidak lengkap $label"}
  '| '+(($columns -replace '[|\r\n]',' ') -join ' | ')+' |'
 }
 if($cursor -ne $story.duration){throw 'Durasi berbeda'}
 $brief=($parts[$md] -replace '(?m)^\*\*\[\d+–.*?\]\*\*\r?\n','' -replace '—(?=\w)','— ') + "`n`n## Mapping Visual`n`n| Scene / Time | Media | Beat | ID | Format | Teks | Gerak |`n|---|---|---|---|---|---|---|`n"+($rows -join "`n")
 if($CheckOnly){Write-Output "ZIP plan-only valid. $($story.scenes.Count) adegan, $($story.cues.Count) cue.";return}
 New-Item -ItemType Directory "$base/input/assets","$base/work"|Out-Null
 [IO.File]::Copy($source,"$base/input/assets.zip",$false)
 foreach($entry in $archive.Entries){
   $dest=if($entry.Name -ceq 'brief.md'){"$base/input/source-brief.md"}else{"$base/input/$($entry.Name)"}
   [IO.Compression.ZipFileExtensions]::ExtractToFile($entry,$dest,$false)
 }
 [IO.File]::WriteAllText("$base/work/normalized.md",$brief)
 @{version=1;stickmanLibrary=$isLibrary;directorStyle=$Style;preproductionV2=$v2;avatar=@{voiceName=$story.voiceName;voiceId=$story.voiceId};components=@{}}|ConvertTo-Json -Depth 5|Set-Content "$base/input/mapping.json"
}finally{$archive.Dispose()}
node scripts/konten.mjs $Id "$base/work/normalized.md" "$base/input/$srt"
if($LASTEXITCODE){exit $LASTEXITCODE}
node scripts/audio.mjs $Id --plan
if($LASTEXITCODE){exit $LASTEXITCODE}
if($Style){node scripts/stickman/director.mjs prepare $Id}
if(!$LASTEXITCODE -and $v2){node scripts/agy/run.mjs $Id plan}
exit $LASTEXITCODE
