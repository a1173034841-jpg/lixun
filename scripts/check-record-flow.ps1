$ErrorActionPreference = "Stop"

$root = Join-Path $PSScriptRoot ".."
$html = Get-Content -Path (Join-Path $root "prototype\index.html") -Raw -Encoding UTF8
$app = Get-Content -Path (Join-Path $root "prototype\app.js") -Raw -Encoding UTF8
$styles = Get-Content -Path (Join-Path $root "prototype\styles.css") -Raw -Encoding UTF8

$htmlRequirements = @(
  'class="record-flow-panel"',
  'class="record-flow-steps"',
  'id="execution-list"',
  'id="history-list"'
)

foreach ($pattern in $htmlRequirements) {
  if ($html -notmatch [regex]::Escape($pattern)) {
    throw "Record flow check failed: missing HTML marker $pattern."
  }
}

$appRequirements = @(
  'function saveConfirmedPlan',
  'function renderExecutionList',
  'function completeTodayPlan',
  'function isExecutionActionDone',
  'function buildTrainingSessions',
  'function renderTrainingSessionCard',
  'function deleteTrainingSession',
  'class="history-session"',
  'data-delete-session',
  'data-complete-plan',
  'data-jump="plan"',
  'showScreen("log")',
  (-join ([char[]](23436,25104,20170,26085,35745,21010)))
)

foreach ($pattern in $appRequirements) {
  if ($app -notmatch [regex]::Escape($pattern)) {
    throw "Record flow check failed: missing app flow marker $pattern."
  }
}

$styleRequirements = @(
  '.record-flow-panel',
  '.record-flow-steps',
  '.history-session',
  '.history-session-trigger',
  '.history-head',
  '.review-actions'
)

foreach ($pattern in $styleRequirements) {
  if ($styles -notmatch [regex]::Escape($pattern)) {
    throw "Record flow check failed: missing style marker $pattern."
  }
}

$manualLogCopy = (-join ([char[]](20445,23384,34917,24405)))
$manualLogTitle = (-join ([char[]](34917,24405,35745,21010,22806,21160,20316)))
if ($html -match 'manual-log|id="log-form"|class="log-form"' -or $html.Contains($manualLogCopy) -or $html.Contains($manualLogTitle)) {
  throw "Record flow check failed: manual supplemental log UI should be removed."
}

Write-Host "Record flow check passed: plan generation, confirmation, execution, and history are clearly separated."
