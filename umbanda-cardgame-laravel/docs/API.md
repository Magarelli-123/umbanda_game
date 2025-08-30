# API (Laravel)

Autenticação: Laravel Sanctum (SPA tokens). Rate limit aplicado.

## Endpoints
- GET `/api/entities?categoria=&q=` — lista/filtra com Scout (q busca nome/aliases/consenso/variacoes).
- GET `/api/entities/{slug}` — detalhe.
- GET `/api/cards?tipo=&linha=&raridade=` — paginação e ordenação.
- POST `/api/match` — inicia partida; body: deckId ou lista de códigos.
- POST `/api/move` — executa ação do jogador; validação + sanitação.
- GET `/api/glossary?q=` — busca simples.
- GET `/api/songs` — listagem descritiva (sem letras integrais).
- GET `/api/symbols` — conceitos (sem grafismos sigilosos).
- GET `/api/axepedia/{slug}` — verbete consolidado com citações e avisos.
- GET `/api/search?q=` — meta-busca (Scout) agregada.

## Modelos (Eloquent)
- `Entity`: translatable(`nome`, `descricao_*`), scoutable, campos conforme `content/entities`.
- `Card`: scoutable; FK opcional para `Entity`.
- `Glossary`: scoutable; termos e variações.
- `Song`, `Symbol` (descrições respeitosas sem detalhes sigilosos).
- `Battle`, `Deck`, `DeckCard`.

## Segurança
- Policies por recurso; capacidade via Laravel-Permission.
- Form Requests + DTO/Enums; sanitize estrito.
- Logs sem PII.

