Param()
if (Test-Path ./backend/vendor/bin/pest) {
  Push-Location ./backend
  ./vendor/bin/pest
  Pop-Location
} else {
  Write-Host "[test-php] Pest not found. Install with composer require pestphp/pest --dev" -ForegroundColor Yellow
}

