$ErrorActionPreference = "Stop"

$stylesPath = Join-Path $PSScriptRoot "..\prototype\styles.css"
$docsPath = Get-ChildItem -Path (Join-Path $PSScriptRoot "..\docs") -Filter "08_v0.2*.md" | Select-Object -First 1 -ExpandProperty FullName
$styles = Get-Content -Path $stylesPath -Raw -Encoding UTF8
$docs = Get-Content -Path $docsPath -Raw -Encoding UTF8

$requiredStylePatterns = @(
  @{ Name = "layout header token"; Pattern = "--layout-header:" },
  @{ Name = "layout tabbar token"; Pattern = "--layout-tabbar:" },
  @{ Name = "screen height token"; Pattern = "--layout-screen:" },
  @{ Name = "z screen token"; Pattern = "--z-screen:" },
  @{ Name = "z nav token"; Pattern = "--z-nav:" },
  @{ Name = "motion fast token"; Pattern = "--motion-fast:" },
  @{ Name = "motion standard token"; Pattern = "--motion-standard:" },
  @{ Name = "ease standard token"; Pattern = "--ease-standard:" },
  @{ Name = "press scale token"; Pattern = "--press-scale:" },
  @{ Name = "screen uses layout token"; Pattern = "height:\s*var\(--layout-screen\)" },
  @{ Name = "screen overscroll containment"; Pattern = "overscroll-behavior:\s*contain" },
  @{ Name = "tabbar z-index"; Pattern = "z-index:\s*var\(--z-nav\)" },
  @{ Name = "tap transition"; Pattern = "transition:\s*transform var\(--motion-fast\) var\(--ease-standard\)" },
  @{ Name = "active press transform"; Pattern = "transform:\s*scale\(var\(--press-scale\)\)" },
  @{ Name = "reduced motion"; Pattern = "@media\s*\(prefers-reduced-motion:\s*reduce\)" },
  @{ Name = "scroll performance"; Pattern = "-webkit-overflow-scrolling:\s*touch" }
)

foreach ($item in $requiredStylePatterns) {
  if ($styles -notmatch $item.Pattern) {
    throw "UI architecture check failed: missing $($item.Name)."
  }
}

if ($styles -match "height:\s*calc\(100% - 74px - 64px\)") {
  throw "UI architecture check failed: screen height still uses hardcoded header/tabbar math."
}

$docColorSystem = -join ([char[]](33394, 31995))
$docMotion = -join ([char[]](21160, 25928))
$docScrollLayer = -join ([char[]](28378, 21160, 23618))
$docOcclusion = -join ([char[]](36974, 25377))

$requiredDocPatterns = @(
  @{ Name = "color system"; Pattern = $docColorSystem },
  @{ Name = "motion system"; Pattern = $docMotion },
  @{ Name = "scroll layer"; Pattern = $docScrollLayer },
  @{ Name = "occlusion rule"; Pattern = $docOcclusion },
  @{ Name = "frame target"; Pattern = "60fps" },
  @{ Name = "z index"; Pattern = "z-index" }
)

foreach ($item in $requiredDocPatterns) {
  if ($docs -notmatch $item.Pattern) {
    throw "UI architecture check failed: blueprint missing $($item.Name)."
  }
}

Write-Host "UI architecture check passed: layout layers, motion tokens, scroll containment, and UI docs are guarded."
