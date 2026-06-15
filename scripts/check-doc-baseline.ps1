$ErrorActionPreference = "Stop"

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$blueprintPath = Get-ChildItem -Path (Join-Path $root "docs") -Filter "08_v0.2*.md" | Select-Object -First 1 -ExpandProperty FullName
$readmePath = Join-Path $root "README.md"
$requirementsPath = Join-Path $root ([Text.Encoding]::UTF8.GetString([Convert]::FromBase64String("ZG9jc1wwMV/pnIDmsYLmlofmoaMubWQ=")))
$dataPath = Get-ChildItem -Path (Join-Path $root "docs") -Filter "02_*.md" | Select-Object -First 1 -ExpandProperty FullName
$prototypePath = Get-ChildItem -Path (Join-Path $root "docs") -Filter "04_*.md" | Select-Object -First 1 -ExpandProperty FullName
$mobilePath = Get-ChildItem -Path (Join-Path $root "docs") -Filter "05_*.md" | Select-Object -First 1 -ExpandProperty FullName
$moduleReadmePath = Join-Path $root "prototype\modules\README.md"
$moduleConstantsPath = Join-Path $root "prototype\modules\constants.js"

if (-not $blueprintPath -or -not (Test-Path $blueprintPath)) {
  throw "Doc baseline check failed: missing docs/08_v0.2大改蓝图.md."
}

if (-not (Test-Path $moduleReadmePath)) {
  throw "Doc baseline check failed: missing prototype/modules/README.md."
}

if (-not (Test-Path $moduleConstantsPath)) {
  throw "Doc baseline check failed: missing prototype/modules/constants.js."
}

$utf8 = [System.Text.Encoding]::UTF8
$readme = [System.IO.File]::ReadAllText($readmePath, $utf8)
$requirements = [System.IO.File]::ReadAllText($requirementsPath, $utf8)
$data = [System.IO.File]::ReadAllText($dataPath, $utf8)
$prototype = [System.IO.File]::ReadAllText($prototypePath, $utf8)
$mobile = [System.IO.File]::ReadAllText($mobilePath, $utf8)
$blueprint = [System.IO.File]::ReadAllText($blueprintPath, $utf8)
$moduleReadme = [System.IO.File]::ReadAllText($moduleReadmePath, $utf8)
$moduleConstants = [System.IO.File]::ReadAllText($moduleConstantsPath, $utf8)
$agentInstructionsPath = Join-Path $root "AGENTS.md"
$finalManualPath = Join-Path $root "docs\superpowers\plans\2026-05-30-ai-coach-mvp-global-execution.md"
$agentInstructions = [System.IO.File]::ReadAllText($agentInstructionsPath, $utf8)
$finalManual = [System.IO.File]::ReadAllText($finalManualPath, $utf8)
$aiCoachProject = "AI " + (-join ([char[]](31169, 25945, 21147, 37327, 35757, 32451, 35745, 21010)))
$wechatLogin = -join ([char[]](24494, 20449, 30331, 24405))
$freeUser = -join ([char[]](20813, 36153, 29992, 25143))
$membership = -join ([char[]](20250, 21592))

$requiredMatches = @(
  @{ Name = "README v2 data"; Text = $readme; Pattern = "exercise_library_v2\.csv" },
  @{ Name = "README 2400 count"; Text = $readme; Pattern = "2400" },
  @{ Name = "data v2 section"; Text = $data; Pattern = "exercise_library_v2\.csv" },
  @{ Name = "data aliases"; Text = $data; Pattern = "aliases" },
  @{ Name = "data variant axes"; Text = $data; Pattern = "variant_axes" },
  @{ Name = "prototype v2"; Text = $prototype; Pattern = "exercise_library_v2\.csv" },
  @{ Name = "profile module scope"; Text = $moduleConstants; Pattern = "PROFILE_SECTIONS" },
  @{ Name = "diet fields"; Text = $moduleConstants; Pattern = "DIET_FIELDS" },
  @{ Name = "AI coach MVP manual"; Text = $finalManual; Pattern = "AI.*MVP" },
  @{ Name = "agent AI coach scope"; Text = $agentInstructions; Pattern = [regex]::Escape($aiCoachProject) },
  @{ Name = "requirements AI coach scope"; Text = $requirements; Pattern = "AI" },
  @{ Name = "requirements WeChat login"; Text = $requirements; Pattern = [regex]::Escape($wechatLogin) },
  @{ Name = "requirements free generation"; Text = $requirements; Pattern = [regex]::Escape($freeUser) },
  @{ Name = "development membership state"; Text = $data + $requirements; Pattern = [regex]::Escape($membership) }
)

foreach ($item in $requiredMatches) {
  if ($item.Text -notmatch $item.Pattern) {
    throw "Doc baseline check failed: missing $($item.Name)."
  }
}

$personalInfo = -join ([char[]](20010, 20154, 20449, 24687))
$trainedEquipment = -join ([char[]](35757, 32451, 36807, 30340, 22120, 26800))
$bodyFat = -join ([char[]](20307, 33026))
$muscleMass = -join ([char[]](32908, 32905, 21547, 37327))
$dietRecord = -join ([char[]](39278, 39135, 35760, 24405))
$equipmentAboveList = -join ([char[]](22120, 26800, 36873, 25321, 25918, 22312, 21160, 20316, 21015, 34920, 19978, 26041))
$weekScope = -join ([char[]](26412, 21608, 22823, 25913, 33539, 22260))
$architectureSplit = -join ([char[]](26550, 26500, 25286, 20998))
$targetModules = -join ([char[]](30446, 26631, 27169, 22359))

if (-not $requirements.Contains($personalInfo)) {
  throw "Doc baseline check failed: missing profile personal info."
}
if (-not $requirements.Contains($trainedEquipment)) {
  throw "Doc baseline check failed: missing profile trained equipment."
}
if (-not $requirements.Contains($bodyFat)) {
  throw "Doc baseline check failed: missing profile body fat."
}
if (-not $requirements.Contains($muscleMass)) {
  throw "Doc baseline check failed: missing profile muscle mass."
}
if (-not $requirements.Contains($dietRecord)) {
  throw "Doc baseline check failed: missing profile diet records."
}
if (-not $mobile.Contains($equipmentAboveList)) {
  throw "Doc baseline check failed: missing mobile equipment above list."
}
if (-not $blueprint.Contains($weekScope)) {
  throw "Doc baseline check failed: missing blueprint week scope."
}
if (-not $blueprint.Contains($architectureSplit)) {
  throw "Doc baseline check failed: missing blueprint architecture split."
}
if (-not $moduleReadme.Contains($targetModules)) {
  throw "Doc baseline check failed: missing module boundary readme."
}

$oldBottomEquipmentRequirement = -join ([char[]](24213, 37096, 65306, 22120, 26800, 36873, 25321))
$oldBottomEquipmentMobile = -join ([char[]](24213, 37096, 22120, 26800, 26639))

if ($requirements -match $oldBottomEquipmentRequirement) {
  throw "Doc baseline check failed: stale wording remains: old bottom equipment in requirements."
}

if ($mobile -match $oldBottomEquipmentMobile) {
  throw "Doc baseline check failed: stale wording remains: old bottom equipment in mobile checklist."
}

if ($prototype -match "当前原型已尝试从.*exercise_library_v1\.csv") {
  throw "Doc baseline check failed: stale wording remains: prototype says v1 fallback only."
}

$staleAiLaterPatterns = @(
  "AI " + (-join ([char[]](31169, 25945, 20108, 26399))),
  (-join ([char[]](19981, 25226))) + " AI " + (-join ([char[]](31169, 25945, 20316, 20026, 39318, 29256, 20027, 20837, 21475))),
  (-join ([char[]](23436, 25972))) + " AI " + (-join ([char[]](31169, 25945))),
  (-join ([char[]](20108, 26399, 25509, 20837))) + " AI " + (-join ([char[]](31169, 25945)))
)

$docsForStaleCheck = @{
  "AGENTS.md" = $agentInstructions
  "requirements" = $requirements
  "prototype" = $prototype
  "blueprint" = $blueprint
  "README" = $readme
}

foreach ($entry in $docsForStaleCheck.GetEnumerator()) {
  foreach ($pattern in $staleAiLaterPatterns) {
    if ($entry.Value.Contains($pattern)) {
      throw "Doc baseline check failed: stale AI-later wording remains in $($entry.Key): $pattern."
    }
  }
}

Write-Host "Doc baseline check passed: v0.2 scope, v2 data, profile scope, and library layout are aligned."
