Param()
Write-Host "[dev] Starting backend (8000) and frontend (5173)"

Start-Process powershell -ArgumentList "-NoExit -Command cd ../backend; if (Test-Path .env) { php artisan serve --host=127.0.0.1 --port=8000 } else { Write-Host '[dev] Backend not installed yet' }"
Start-Process powershell -ArgumentList "-NoExit -Command cd ../frontend; if (Test-Path package.json) { npm run dev } else { Write-Host '[dev] Frontend not installed yet' }"

