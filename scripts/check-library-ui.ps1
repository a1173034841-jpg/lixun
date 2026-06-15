$ErrorActionPreference = "Stop"

$stylesPath = Join-Path $PSScriptRoot "..\prototype\styles.css"
$htmlPath = Join-Path $PSScriptRoot "..\prototype\index.html"
$appPath = Join-Path $PSScriptRoot "..\prototype\app.js"

$styles = Get-Content -Path $stylesPath -Raw -Encoding UTF8
$html = Get-Content -Path $htmlPath -Raw -Encoding UTF8
$app = Get-Content -Path $appPath -Raw -Encoding UTF8
$clearStatusText = (-join ([char[]](24050, 23637, 31034))) + ' ${visibleCount} / ' + (-join ([char[]](20849))) + ' ${items.length}'

$requiredPatterns = @(
  @{ Name = "result title id"; Text = 'id="library-result-title"' },
  @{ Name = "stable library rows"; Text = 'grid-template-rows:\s*auto auto auto auto minmax\(0,\s*1fr\)' },
  @{ Name = "bounded workbench height"; Text = 'max-height:\s*100%' },
  @{ Name = "left rail width"; Text = 'grid-template-columns:\s*72px\s+minmax\(0,\s*1fr\)' },
  @{ Name = "mobile left rail width"; Text = 'grid-template-columns:\s*64px\s+minmax\(0,\s*1fr\)' },
  @{ Name = "hidden rail scrollbar"; Text = '\.muscle-rail::-webkit-scrollbar' },
  @{ Name = "hidden list scrollbar"; Text = '\.exercise-stage \.exercise-list::-webkit-scrollbar' },
  @{ Name = "bounded equipment dock"; Text = 'max-height:\s*76px' },
  @{ Name = "grid card footer"; Text = '\.exercise-card-footer' },
  @{ Name = "grid card action width"; Text = 'width:\s*100%' },
  @{ Name = "bounded card meta"; Text = 'max-height:\s*50px' }
)

foreach ($pattern in $requiredPatterns) {
  $target = if ($pattern.Name -match "result title id") { "$html`n$app" } else { $styles }
  if ($target -notmatch $pattern.Text) {
    throw "Library UI check failed: missing $($pattern.Name)."
  }
}

if (-not $app.Contains($clearStatusText)) {
  throw "Library UI check failed: missing clear page status."
}

Write-Host "Library UI check passed: mobile layout, status text, filters, and card density are guarded."
