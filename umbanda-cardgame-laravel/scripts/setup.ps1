Param()
Write-Host "[setup] Preparing backend (Laravel) and frontend (Vite)"

# Ensure backend folder exists
if (!(Test-Path ../backend)) { New-Item -ItemType Directory -Path ../backend | Out-Null }
if (!(Test-Path ../frontend)) { New-Item -ItemType Directory -Path ../frontend | Out-Null }
if (!(Test-Path ../content)) { New-Item -ItemType Directory -Path ../content | Out-Null }
if (!(Test-Path ../assets/models)) { New-Item -ItemType Directory -Path ../assets/models -Force | Out-Null }
if (!(Test-Path ../tests-e2e)) { New-Item -ItemType Directory -Path ../tests-e2e | Out-Null }

# Backend install (requires internet)
if (!(Test-Path ../backend/artisan)) {
  Write-Host "[setup] Installing Laravel in backend/" -ForegroundColor Cyan
  try {
    composer create-project laravel/laravel ../backend
  } catch {
    Write-Warning "Composer failed. Install manually: composer create-project laravel/laravel backend"
  }
}

Push-Location ../backend
try {
  Write-Host "[setup] Installing Laravel packages" -ForegroundColor Cyan
  composer require laravel/sanctum laravel/scout spatie/laravel-translatable spatie/laravel-query-builder spatie/laravel-permission itsgoingd/clockwork meilisearch/meilisearch-php --no-interaction
  composer require laravel/breeze --dev --no-interaction
  php artisan breeze:install api
  php artisan vendor:publish --provider="Clockwork\Support\Laravel\ClockworkServiceProvider"
} catch { Write-Warning "Package install failed; you can rerun later." }
Pop-Location

# Frontend scaffold
Push-Location ../frontend
if (!(Test-Path package.json)) {
  Write-Host "[setup] Bootstrapping frontend (Vite + React + TS)" -ForegroundColor Cyan
  npm init -y | Out-Null
  npm pkg set type="module"
  npm i -D vite typescript @types/react @types/react-dom vitest @vitejs/plugin-react eslint prettier eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks @testing-library/react @testing-library/jest-dom
  npm i react react-dom three @react-three/fiber @react-three/drei zustand zod howler i18next react-i18next
}
Pop-Location

Write-Host "[setup] Done. Next: npm run dev" -ForegroundColor Green

