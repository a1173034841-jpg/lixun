$ErrorActionPreference = "Stop"

$appPath = Join-Path $PSScriptRoot "..\prototype\app.js"
$app = Get-Content -Path $appPath -Raw -Encoding UTF8
$htmlPath = Join-Path $PSScriptRoot "..\prototype\index.html"
$html = Get-Content -Path $htmlPath -Raw -Encoding UTF8
$stylesPath = Join-Path $PSScriptRoot "..\prototype\styles.css"
$styles = Get-Content -Path $stylesPath -Raw -Encoding UTF8

$customerCopyForbidden = @(
  (-join ([char[]](21407,22411,26399))),
  (-join ([char[]](27169,25311,35746,38405))),
  (-join ([char[]](20999,22238,20813,36153))),
  (-join ([char[]](35270,39057,32,47,32,51,68,32,25945,23398,21344,20301))),
  (-join ([char[]](35780,20998,25490,24207))),
  (-join ([char[]](32467,26524,19981,26159,38543,26426))),
  (-join ([char[]](35760,24405,39029,19981,20250,21333,29420,29983,25104,35745,21010))),
  "localStorage.lixun",
  (-join ([char[]](36825,37324))),
  (-join ([char[]](21516,27493))),
  (-join ([char[]](26435,30410))),
  (-join ([char[]](25512,33616,36923,36753))),
  (-join ([char[]](33258,21160,35835,21462))),
  (-join ([char[]](19981,38656,35201,27599,22825))),
  "undefined"
)

foreach ($pattern in $customerCopyForbidden) {
  if (($html + $app) -match [regex]::Escape($pattern)) {
    throw "Prototype flow check failed: customer-facing copy contains internal language: $pattern."
  }
}

if ($app -match "data-complete-action") {
  throw "Prototype flow check failed: action-level completion buttons are not allowed. Use plan-level completion."
}

if ($app -notmatch "data-complete-plan") {
  throw "Prototype flow check failed: missing plan-level completion button."
}

if ($app -notmatch "lixun_user_session") {
  throw "Prototype flow check failed: missing WeChat login placeholder session."
}

if ($app -notmatch "lixun_membership_state") {
  throw "Prototype flow check failed: missing membership/free generation state."
}

if ($app -notmatch "skipProfileOnboarding") {
  throw "Prototype flow check failed: profile onboarding must be skippable with conservative defaults."
}

if ($app -notmatch "remainingGenerations") {
  throw "Prototype flow check failed: plan generation must expose remaining free generation count."
}

$aiCoachLabel = "AI " + (-join ([char[]](31169, 25945)))
if (($app + $html) -notmatch [regex]::Escape($aiCoachLabel)) {
  throw "Prototype flow check failed: plan page must present AI coach MVP positioning."
}

if ($app -notmatch "isPlaceholderExercise") {
  throw "Prototype flow check failed: placeholder exercise filtering is missing."
}

if ($app -notmatch "normalizeEquipmentIds") {
  throw "Prototype flow check failed: CSV exercises must support multiple equipment ids."
}

if ($app -notmatch "exerciseSupportsEquipment\(item, state\.libraryEquipment\)") {
  throw "Prototype flow check failed: library filters must match any supported equipment id, not only one display name."
}

if ($app -notmatch "getLibraryEquipmentOptions") {
  throw "Prototype flow check failed: action library must expose the full equipment option set."
}

if ($app -notmatch "renderSummaryDetails") {
  throw "Prototype flow check failed: weekly/monthly history summaries must render drill-down details."
}

if ($app -notmatch "summary-detail-day") {
  throw "Prototype flow check failed: history drill-down must group details by day."
}

if ($styles -match '\.screen\[data-screen="library"\]\s*\{[^}]*calc\(74px \+ env\(safe-area-inset-bottom\)\)') {
  throw "Prototype flow check failed: library screen reserves bottom-nav height twice, causing unused blank space."
}

if ($styles -notmatch "summary-card-trigger") {
  throw "Prototype flow check failed: summary cards need a visible expandable trigger."
}

$hardcodedTodayPatterns = @(
  "toDateKey\(new Date\(2026,\s*4,\s*13\)\)",
  "valueAsDate\s*=\s*new Date\(2026,\s*4,\s*13\)",
  "calendarDate:\s*new Date\(2026,\s*4,\s*13\)",
  "selectedDate:\s*toDateKey\(new Date\(2026,\s*4,\s*13\)\)"
)

foreach ($pattern in $hardcodedTodayPatterns) {
  if ($app -match $pattern) {
    throw "Prototype flow check failed: production today must use getToday()/getTodayKey(), not the demo date."
  }
}

$csvPath = Join-Path $PSScriptRoot "..\data\exercise_library_v1.csv"
$exerciseCount = (Import-Csv -Path $csvPath -Encoding UTF8 | Measure-Object).Count
if ($exerciseCount -lt 400) {
  throw "Prototype flow check failed: expected at least 400 exercises, found $exerciseCount."
}

& (Join-Path $PSScriptRoot "check-doc-baseline.ps1")
& (Join-Path $PSScriptRoot "check-ui-system.ps1")
& (Join-Path $PSScriptRoot "check-ui-architecture.ps1")
& (Join-Path $PSScriptRoot "check-profile-center.ps1")
& (Join-Path $PSScriptRoot "check-library-ui.ps1")
& (Join-Path $PSScriptRoot "check-library-grid-ui.ps1")
& (Join-Path $PSScriptRoot "check-library-performance.ps1")
& (Join-Path $PSScriptRoot "check-record-flow.ps1")
& (Join-Path $PSScriptRoot "check-workout-execution-ui.ps1")
& (Join-Path $PSScriptRoot "check-touch-targets.ps1")
node (Join-Path $PSScriptRoot "check-exercise-library.js")
node (Join-Path $PSScriptRoot "check-library-card-render.js")
node (Join-Path $PSScriptRoot "check-plan-replacement-variety.js")

Write-Host "Prototype flow check passed: execution is plan-level, not action-level."
