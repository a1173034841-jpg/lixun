$ErrorActionPreference = "Stop"

$appPath = Join-Path $PSScriptRoot "..\prototype\app.js"
$htmlPath = Join-Path $PSScriptRoot "..\prototype\index.html"
$app = Get-Content -Path $appPath -Raw -Encoding UTF8
$html = Get-Content -Path $htmlPath -Raw -Encoding UTF8

$requiredAppPatterns = @(
  'librarySearchQuery',
  'libraryPage',
  'libraryPageSize:\s*40',
  'buildExerciseIndexes',
  'getFilteredLibraryItems',
  'renderLibraryPage',
  'debounce',
  'data-load-more-library'
)

foreach ($pattern in $requiredAppPatterns) {
  if ($app -notmatch $pattern) {
    throw "Library performance check failed: missing app pattern $pattern."
  }
}

$requiredHtmlPatterns = @(
  'id="library-search"',
  'id="library-page-status"',
  'id="library-load-more"'
)

foreach ($pattern in $requiredHtmlPatterns) {
  if ($html -notmatch $pattern) {
    throw "Library performance check failed: missing HTML pattern $pattern."
  }
}

$oldFullRenderPattern = '\$\("#library-list"\)\.innerHTML\s*=\s*items\.length\s*\?\s*items\s*\.map'
if ($app -match $oldFullRenderPattern) {
  throw "Library performance check failed: library still renders the full filtered result set."
}

Write-Host "Library performance check passed: search, pagination, and render guards are present."
