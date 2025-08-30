# Conectar ao seu Git pessoal

Este projeto ainda não possui remoto configurado. Para publicar no seu Git pessoal (ex.: GitHub), siga um dos caminhos:

## 1) GitHub CLI (recomendado)

Requisitos: `gh` autenticado na sua conta pessoal.

```sh
cd umbanda-cardgame-laravel
gh repo create umbanda-cardgame-laravel --private --source=. --remote=origin --push
```

Altere `--private` para `--public` se preferir.

## 2) Manual (GitHub via HTTPS)

1. Crie um repositório vazio na sua conta (sem README inicial).
2. Conecte o remoto:

```sh
cd umbanda-cardgame-laravel
git remote add origin https://github.com/SEU_USUARIO/umbanda-cardgame-laravel.git
git add .
git commit -m "chore: monorepo scaffold"
git push -u origin main
```

## Configurar identidade local

```sh
git config user.name "Seu Nome"
git config user.email "seu.email@exemplo.com"
```

> Observação: Caso você esteja logado no Git corporativo na máquina, use o `gh auth login` para alternar para sua conta pessoal antes de criar o repositório.

