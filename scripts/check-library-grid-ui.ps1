$ErrorActionPreference = "Stop"

$root = Join-Path $PSScriptRoot ".."
$app = Get-Content -Path (Join-Path $root "prototype\app.js") -Raw -Encoding UTF8
$styles = Get-Content -Path (Join-Path $root "prototype\styles.css") -Raw -Encoding UTF8

$appRequirements = @(
  'class="exercise-media"',
  'class="exercise-media-figure"',
  'class="exercise-card-body"',
  'class="exercise-card-footer"',
  'data-detail="${item.id}"'
)

foreach ($pattern in $appRequirements) {
  if ($app -notmatch [regex]::Escape($pattern)) {
    throw "Library grid UI check failed: missing app marker $pattern."
  }
}

$styleRequirements = @(
  'grid-template-columns: repeat(2, minmax(0, 1fr))',
  'grid-auto-rows: 284px',
  'grid-template-rows: 104px 136px 44px',
  'height: 284px',
  '.exercise-media',
  'height: 104px',
  '.exercise-media-figure',
  '.exercise-card-footer'
)

foreach ($pattern in $styleRequirements) {
  if ($styles -notmatch [regex]::Escape($pattern)) {
    throw "Library grid UI check failed: missing style marker $pattern."
  }
}

Write-Host "Library grid UI check passed: action library uses media-first grid cards."
