# Umbanda Card Game (Monorepo)

Projeto monorepo para um card game online inspirado em Umbanda (com máximo respeito cultural). Backend em Laravel 11; frontend em React + TypeScript com Inertia.js; 3D com Three.js; IA adversária opcional (Python FastAPI).

Importante: Não publicamos segredos litúrgicos, receitas rituais, letras integrais de pontos cantados, nem grafismos sigilosos. Toda informação deve citar fontes e indicar consenso vs variações.

## Estrutura

- `backend/` — Laravel 11 (instalação automatizada por script)
- `frontend/` — Vite + React + TS (Inertia.js)
- `content/` — Dados/dicionários/enciclopédia (JSON/YAML)
- `assets/` — Models glTF, imagens e áudio licenciados
- `scripts/` — ETL/seed/validação e automação de setup
- `tests-e2e/` — Playwright
- `docs/` — Documentação, ética, fontes e licenças
- `.vscode/` — Tasks/launch para VS Code

## Como iniciar (local)

1. Node 18+, PNPM (recomendado) e PHP 8.2+ com Composer.
2. Rode um dos comandos:
   - `pnpm setup` ou `npm run setup` ou `composer run setup` (alias).
3. Depois:
   - `pnpm dev` para iniciar API (8000) + front (5173).

Observação sobre Git: este repositório ainda não foi conectado a remoto. Use sua conta pessoal (GitHub/GitLab) conforme instruções em `docs/GIT_PERSONAL.md`.

## Ética e segurança

- Ver `docs/ETHICS_AND_SAFETY.md`.
- Entradas sem fontes são rejeitadas pelo ETL.
- “Pontos cantados”: descritivo temático; sem letras integrais.
- “Pontos riscados”: conceitos históricos gerais; sem grafismos específicos.

## Licenças

- Preferir assets CC0/CC-BY. Detalhes em `docs/ASSETS_LICENSES.md`.

