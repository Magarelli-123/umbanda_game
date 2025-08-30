# Ética, Segurança e Escopo Cultural

Este projeto trata a Umbanda com máximo respeito. Não publicamos segredos litúrgicos, grafismos sigilosos ou instruções rituais. Toda informação é descritiva/educativa e baseada em fontes de qualidade, reconhecendo variações entre casas, linhas e regiões.

Princípios:
- Respeito: linguagem neutra, sem estereótipos; evitar dogmatizar.
- Fidelidade histórica: representar espaços e práticas de forma contextualizada, com notas de consenso vs. variações.
- Transparência: cada item possui `fontes[]` e marcação `consenso` vs `variacoes[]`.
- Privacidade: sem PII; logs sem dados sensíveis; LGPD.
- Conteúdo sensível: usar campo `sensivel = true` para restringir detalhes e exibir aviso.
- Pontos cantados: apenas temas/propósitos, sem letras integrais.
- Pontos riscados: descrição conceitual e histórica geral; sem grafismos específicos.

Arena (terreno de jogo): inspirado em um terreiro típico, de forma genérica (congá, atabaques e ambientação sem símbolos exclusivos de casas/linhas).

Segurança técnica:
- CORS/Helmet e Rate Limit em produção.
- Varredura de inputs; validação estrita no ETL e nas APIs.
- Dependências auditadas.
