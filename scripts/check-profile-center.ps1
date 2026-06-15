$ErrorActionPreference = "Stop"

$root = Join-Path $PSScriptRoot ".."
$html = Get-Content -Path (Join-Path $root "prototype\index.html") -Raw -Encoding UTF8
$app = Get-Content -Path (Join-Path $root "prototype\app.js") -Raw -Encoding UTF8
$styles = Get-Content -Path (Join-Path $root "prototype\styles.css") -Raw -Encoding UTF8

$htmlRequirements = @(
  'id="profile-identity-card"',
  'id="body-metrics-card"',
  'id="trained-equipment-card"',
  'id="diet-log-panel"',
  'id="diet-log-form"',
  'id="diet-log-list"',
  'class="diet-log-summary"',
  'class="diet-log-body"',
  'id="gym-profile-panel"',
  'id="gym-profile-summary"',
  'name="nickname"',
  'name="bodyFatRate"',
  'name="muscleMass"',
  'name="calories"',
  'name="protein"',
  'name="carbs"',
  'name="fat"',
  'name="water"'
)

foreach ($pattern in $htmlRequirements) {
  if ($html -notmatch [regex]::Escape($pattern)) {
    throw "Profile center check failed: missing HTML marker $pattern."
  }
}

$appRequirements = @(
  'function getDietLogs',
  'function saveDietLogs',
  'function renderDietLogs',
  'function showInlineConfirm',
  'data-edit-diet',
  'data-delete-diet',
  'data-edit-body-report',
  'data-delete-body-report',
  'function getTrainedEquipmentStats',
  'function renderTrainedEquipment',
  'function renderProfileIdentity',
  'function renderBodyMetrics',
  'function placeBodyProfileEditor',
  'closeSubpage();',
  'data-open-body-settings',
  'data-skip-profile-card',
  'function dietLogsByDate',
  'function renderSelectedDayTimeline',
  'function renderDietDaySummary',
  'localStorage.setItem("lixun_diet_logs"',
  'diet-macro-row',
  'body-scan-athlete.png',
  'body-scan-image'
)

foreach ($pattern in $appRequirements) {
  if ($app -notmatch [regex]::Escape($pattern)) {
    throw "Profile center check failed: missing app function $pattern."
  }
}

if ($app -match 'window\.confirm|(?<!Inline)confirm\(') {
  throw "Profile center check failed: destructive CRUD should use in-app confirmation, not browser confirm."
}

$styleRequirements = @(
  '.profile-dashboard',
  '.metric-grid',
  '.equipment-usage-list',
  '.diet-log-panel',
  '.inline-confirm-layer',
  '.inline-confirm-card',
  '.diet-log-summary',
  '.diet-log-body',
  '.diet-macro-row',
  '.calendar-day.has-diet',
  '.diet-day-history',
  '.diet-day-summary',
  '.diet-storage-note',
  '.profile-section',
  '.profile-card-actions',
  '.profile-section-head',
  '.profile-dashboard .settings-panel',
  '.gym-panel-summary',
  '.gym-panel-body',
  '.gym-panel:not([open])',
  '.body-scan-image'
)

foreach ($pattern in $styleRequirements) {
  if ($styles -notmatch [regex]::Escape($pattern)) {
    throw "Profile center check failed: missing style marker $pattern."
  }
}

$bodyScanImage = Join-Path $root "prototype\assets\media\body-scan-athlete.png"
if (-not (Test-Path $bodyScanImage)) {
  throw "Profile center check failed: missing body scan image asset."
}

Write-Host "Profile center check passed: personal center contains identity, body metrics, trained equipment, and diet records."
