# Changelog

Todas as mudanças notáveis deste projeto são documentadas aqui.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o
projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não publicado]

### Adicionado

- Testes de `util`, `config`, definições (actions, feedbacks, presets e
  variáveis) e callbacks das actions, com cobertura mínima exigida no CI.
- Governança do repositório: changelog, guia de contribuição, política de
  segurança, código de conduta, templates de issue, Dependabot e CodeQL.

### Corrigido

- `tsconfig.json` de typecheck, que herdava `rootDir: ./src` e quebrava ao
  incluir `vitest.config.ts`.

## [1.0.5] - 2026-11-07

### Adicionado

- Verificação e publicação de releases automatizadas no CI.

## [1.0.4] - 2026-11-04

### Corrigido

- Vinheta e moldura permitidas no modo Hit.

## [1.0.0] - 2026-11-04

### Adicionado

- Hit momentâneo e opções enxutas por modo: actions, feedbacks, presets e
  variáveis para controlar o Pulse FX pelo Bitfocus Companion.
