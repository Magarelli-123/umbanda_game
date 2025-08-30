Param()
Push-Location ../tests-e2e
if (Test-Path package.json) {
  npm test
} else {
  Write-Host "[e2e] Installing Playwright deps" -ForegroundColor Cyan
  npm init -y | Out-Null
  npm i -D @playwright/test
  Add-Content -Path package.json -Value (Get-Content package.json | % { $_ } | ConvertFrom-Json | ForEach-Object { $_.scripts.test = "playwright test"; $_ } | ConvertTo-Json -Depth 10)
  npx playwright install --with-deps
  npm run test
}
Pop-Location

