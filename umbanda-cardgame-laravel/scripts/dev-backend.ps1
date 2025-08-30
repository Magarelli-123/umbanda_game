Param()
if (Test-Path ./backend/artisan) {
  Push-Location ./backend
  php artisan serve --host=127.0.0.1 --port=8000
  Pop-Location
} else {
  Write-Host "[dev:backend] backend/artisan not found. Run npm run setup first." -ForegroundColor Yellow
}

