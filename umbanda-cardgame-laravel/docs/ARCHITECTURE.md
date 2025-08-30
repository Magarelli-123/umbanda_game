# Arquitetura

- Backend: Laravel 11 (API REST em `:8000`) com Sanctum, Scout (Meilisearch), Breeze (API), Spatie libs, Permission.
- Frontend: React + TypeScript + Vite (porta `:5173`).
- Decisão sobre Inertia/Livewire: adotamos frontend desacoplado (REST) para a mesa 3D e Axépedia. Inertia poderá ser integrado para páginas server-driven (login/perfil) após o backend estar pronto.
- 3D: Three.js via React Three Fiber; assets glTF em `assets/models/` (placeholders gerados por script; sem símbolos sigilosos).
- ETL: Node + Zod valida datasets de `content/` antes de importar para o DB; itens sem `fontes[]` são rejeitados.
- Busca: Laravel Scout com driver Meilisearch, indexando `Entity`, `Glossary`, `Card`.

## APIs (planejadas)
- GET `/api/entities?categoria=&q=`
- GET `/api/entities/{slug}`
- GET `/api/cards`
- POST `/api/match`
- POST `/api/move`
- GET `/api/glossary?q=`
- GET `/api/songs`
- GET `/api/symbols`
- GET `/api/axepedia/{slug}`
- GET `/api/search?q=`

## Arena (Terreiro)
Visual inspirado em um terreiro (congá genérico, atabaques genéricos, chão de terra batida), sem símbolos exclusivos de casas/linhas. Objetivo: fidelidade histórica/espacial com respeito cultural.

