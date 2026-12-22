param([string]$RuntimePath,[string]$OutputDirectory = 'D:\softwares\Municipalaccounting-Accountant-Edition-v1.0.0-Windows-x64')
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
if (!(Test-Path -LiteralPath (Join-Path $RuntimePath 'node.exe'))) { throw 'Supply the official Windows x64 Node.js 24 runtime folder.' }
if (Test-Path -LiteralPath $OutputDirectory) { throw 'Choose a new output directory to avoid overwriting a working installation.' }
New-Item -ItemType Directory -Path $OutputDirectory | Out-Null
foreach ($name in @('app','public')) { Copy-Item -LiteralPath (Join-Path $projectRoot $name) -Destination $OutputDirectory -Recurse }
New-Item -ItemType Directory -Path (Join-Path $OutputDirectory 'docs') | Out-Null
Get-ChildItem -LiteralPath (Join-Path $projectRoot 'docs') -File -Filter '*.md' | Copy-Item -Destination (Join-Path $OutputDirectory 'docs')
foreach ($name in @('README.md','LICENSE','START-HERE.txt')) { Copy-Item -LiteralPath (Join-Path $projectRoot $name) -Destination $OutputDirectory }
Copy-Item -LiteralPath $RuntimePath -Destination (Join-Path $OutputDirectory 'runtime') -Recurse
$launcher = Join-Path $OutputDirectory 'Municipalaccounting-Accountant.exe'
& C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /reference:System.Windows.Forms.dll "/out:$launcher" (Join-Path $PSScriptRoot 'Launcher.cs')
if ($LASTEXITCODE -ne 0) { throw 'Windows launcher compilation failed.' }
$archive = $OutputDirectory + '.zip'
Compress-Archive -Path (Join-Path $OutputDirectory '*') -DestinationPath $archive
Get-FileHash -LiteralPath $archive -Algorithm SHA256
