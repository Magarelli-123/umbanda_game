# Backend (Laravel) — instalação

Requisitos: PHP 8.2+, Composer, extensões comuns (mbstring, openssl, pdo, pdo_pgsql ou sqlite3), Node (para Vite assets).

## Instalar

```sh
composer create-project laravel/laravel backend
cd backend
composer require laravel/sanctum laravel/scout spatie/laravel-translatable spatie/laravel-query-builder spatie/laravel-permission itsgoingd/clockwork meilisearch/meilisearch-php
composer require laravel/breeze --dev
php artisan breeze:install api
```

Opcional (Docker): `laravel/sail`.

## Próximos passos
- Configurar DB (PostgreSQL preferencial) no `.env`.
- Adicionar migrations/models para `entities`, `cards`, `songs`, `symbols`, `glossary`, `battles`, `decks`, `deck_cards`.
- Configurar Scout (SCOUT_DRIVER=meilisearch).
- Criar rotas da API conforme `docs/ARCHITECTURE.md`.

