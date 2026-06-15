$ErrorActionPreference = "Stop"

$stylesPath = Join-Path $PSScriptRoot "..\prototype\styles.css"
$styles = Get-Content -Path $stylesPath -Raw -Encoding UTF8

if ($styles -match '\.plan-card:active') {
  throw "Touch target check failed: .plan-card must not scale on active; it can move nested buttons away from the tap point."
}

if ($styles -notmatch 'button:active') {
  throw "Touch target check failed: button active feedback is missing."
}

Write-Host "Touch target check passed: card containers do not steal button tap feedback."
