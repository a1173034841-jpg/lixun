$ErrorActionPreference = "Stop"

$stylesPath = Join-Path $PSScriptRoot "..\prototype\styles.css"
$styles = Get-Content -Path $stylesPath -Raw -Encoding UTF8

$requiredTokens = @(
  "--color-bg",
  "--color-surface",
  "--color-text",
  "--color-text-muted",
  "--color-border",
  "--color-primary",
  "--color-accent",
  "--color-graphite",
  "--color-info",
  "--color-success",
  "--type-caption",
  "--type-label",
  "--type-body-secondary",
  "--type-body",
  "--type-card-title",
  "--type-section-title",
  "--type-screen-title",
  "--type-large-title",
  "--type-data",
  "--space-1",
  "--space-2",
  "--space-3",
  "--space-4",
  "--space-5",
  "--radius-card",
  "--radius-control",
  "--touch-min",
  "--layout-header",
  "--layout-tabbar",
  "--layout-screen",
  "--z-nav",
  "--motion-fast",
  "--motion-standard",
  "--ease-standard"
)

foreach ($token in $requiredTokens) {
  if ($styles -notmatch [regex]::Escape($token)) {
    throw "UI system check failed: missing design token $token."
  }
}

$requiredUsages = @(
  "font-size: var\(--type-body\)",
  "min-height: var\(--touch-min\)",
  "border-radius: var\(--radius-card\)",
  "padding: var\(--space-4\)"
)

foreach ($usage in $requiredUsages) {
  if ($styles -notmatch $usage) {
    throw "UI system check failed: expected normalized usage '$usage'."
  }
}

if ($styles -match "letter-spacing:\s*-") {
  throw "UI system check failed: negative letter spacing is not allowed."
}

$hardcodedFontSize = [regex]::Matches($styles, 'font-size:\s*(?!var\(--type-|var\(--text-)([0-9.]+rem|[0-9.]+px)')
if ($hardcodedFontSize.Count -gt 0) {
  $sample = $hardcodedFontSize[0].Value
  throw "UI system check failed: font sizes must use typography tokens, found '$sample'."
}

$designPath = Join-Path $PSScriptRoot "..\DESIGN.md"
if (-not (Test-Path $designPath)) {
  throw "UI system check failed: missing DESIGN.md."
}

$design = Get-Content -Path $designPath -Raw -Encoding UTF8
$premiumCoach = -join ([char[]](39640, 32423, 36816, 21160, 31169, 25945))
if ($design -notmatch $premiumCoach) {
  throw "UI system check failed: DESIGN.md must capture the premium coach design direction."
}

if ($styles -match "#d44734|#ad3529|#fff0ed") {
  throw "UI system check failed: stale red-first palette remains in core tokens."
}

if ($styles -match "--color-app:\s*#111714" -or $styles -match 'screen\[data-screen="library"\][\s\S]{0,160}background:\s*var\(--color-graphite\)') {
  throw "UI system check failed: core app or library surface must not default to dark-mode graphite."
}

Write-Host "UI system check passed: typography, spacing, color, and touch tokens are present."
