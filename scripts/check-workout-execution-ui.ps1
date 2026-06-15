$ErrorActionPreference = "Stop"

$root = Join-Path $PSScriptRoot ".."
$html = Get-Content -Path (Join-Path $root "prototype\index.html") -Raw -Encoding UTF8
$app = Get-Content -Path (Join-Path $root "prototype\app.js") -Raw -Encoding UTF8
$styles = Get-Content -Path (Join-Path $root "prototype\styles.css") -Raw -Encoding UTF8

$htmlRequirements = @(
  'id="execution-list"',
  'class="record-flow-panel"',
  'id="history-list"'
)

foreach ($pattern in $htmlRequirements) {
  if ($html -notmatch [regex]::Escape($pattern)) {
    throw "Workout execution UI check failed: missing HTML marker $pattern."
  }
}

$appRequirements = @(
  'function renderExecutionAction',
  'function renderExecutionSetRows',
  'function getExecutionDraft',
  'function saveExecutionDraft',
  'function isExecutionActionDone',
  'set-summary',
  'set-status',
  'data-toggle-set',
  'data-toggle-action',
  'data-complete-plan'
)

foreach ($pattern in $appRequirements) {
  if ($app -notmatch [regex]::Escape($pattern)) {
    throw "Workout execution UI check failed: missing app marker $pattern."
  }
}

$styleRequirements = @(
  '.execution-action',
  '.set-row',
  '.set-row.done',
  '.set-summary',
  '.set-status',
  '.execution-footer'
)

foreach ($pattern in $styleRequirements) {
  if ($styles -notmatch [regex]::Escape($pattern)) {
    throw "Workout execution UI check failed: missing style marker $pattern."
  }
}

Write-Host "Workout execution UI check passed: record page supports checklist-style set logging."
