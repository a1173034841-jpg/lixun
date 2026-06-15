$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$files = @(
  (Join-Path $root "docs\agent-instructions.md"),
  (Join-Path $root "AGENTS.md"),
  (Join-Path $root "CLAUDE.md")
)

$existingFiles = $files | Where-Object { Test-Path -LiteralPath $_ }

if ($existingFiles.Count -eq 0) {
  throw "No agent instruction files found."
}

$source = $existingFiles | Sort-Object { (Get-Item -LiteralPath $_).LastWriteTimeUtc } -Descending | Select-Object -First 1
$content = Get-Content -LiteralPath $source -Raw -Encoding UTF8
$content = $content -replace '(?s)^<!--\s*This file is synced across docs/agent-instructions\.md, AGENTS\.md, and CLAUDE\.md\..*?-->\s*', ''
$content = $content.TrimStart().TrimEnd()

$header = @"
<!--
This file is synced across docs/agent-instructions.md, AGENTS.md, and CLAUDE.md.
Edit any one of those files, then run scripts/sync-agent-docs.ps1.
-->

"@

foreach ($target in $files) {
  Set-Content -LiteralPath $target -Value ($header + $content + "`n") -Encoding UTF8 -NoNewline
  Write-Output "Synced $target"
}
