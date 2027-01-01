<h1 align="center">Spresenter Pulse FX — módulo do Companion</h1>

<p align="center">
  <a href="https://github.com/ariellaureanorosas/companion-module-spresenter-pulse-fx/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/ariellaureanorosas/companion-module-spresenter-pulse-fx/ci.yml?branch=master&style=flat-square&label=CI" /></a>
  <a href="https://github.com/ariellaureanorosas/companion-module-spresenter-pulse-fx/releases"><img alt="Última versão" src="https://img.shields.io/github/v/release/ariellaureanorosas/companion-module-spresenter-pulse-fx?style=flat-square&label=release" /></a>
  <a href="LICENSE"><img alt="Licença: MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-22d3ee?style=flat-square" /></a>
  <a href="https://companion.free/"><img alt="Bitfocus Companion 4.3+" src="https://img.shields.io/badge/Companion-4.3%2B-8b5cf6?style=flat-square" /></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square" />
</p>

<p align="center">
  <b>Strobe, Pulse e Hit do Spresenter no seu Stream Deck.</b><br />
  <sub>Módulo do <a href="https://companion.free/">Bitfocus Companion</a> para o plugin <a href="https://github.com/ariellaureanorosas/spresenter-pulse-fx">Pulse FX</a>: segure o botão para acender, solte para apagar — com feedback de estado em tempo real.</sub>
</p>

<p align="center">
  <a href="#destaques">Destaques</a> ·
  <a href="#requisitos">Requisitos</a> ·
  <a href="#o-que-o-módulo-oferece">O que oferece</a> ·
  <a href="#desenvolvimento">Desenvolvimento</a> ·
  <a href="#estrutura">Estrutura</a> ·
  <a href="#contrato-usado">Contrato usado</a>
</p>

---

## Destaques

| Recurso | O que faz |
| :-- | :-- |
| **Botão momentâneo** | Liga o Strobe/Pulse/Hit ao apertar e desliga ao soltar. |
| **Feedback de estado** | O botão reflete o efeito ativo (por dono e por modo), a trava de 3 Hz e a falta de conexão. |
| **Presets prontos** | Segurar para acender (Strobe/Pulse/Hit), alternar, parar tudo e trava de 3 Hz. |
| **Trava de segurança** | Liga/desliga a trava de 3 Hz do plugin direto do Companion. |

O estado vem de
`GET /api/v1/plugins/com.spresenter.pulse-fx/requests/state`.

## Requisitos

- Companion 4.3 ou superior (API 2.x). Testado em Companion 5.1.1.
- Pulse FX **1.4.3+** instalado e ativo no Spresenter (o botão da trava de 3 Hz
  exige a 1.4.1; efeitos e feedbacks funcionam na 1.4.0; **Hit exige 1.4.3**).
- API externa do Spresenter ligada e token com `plugins:invoke`.

## O que o módulo oferece

| Tipo | Itens |
|---|---|
| Ações | ligar, desligar, alternar, parar tudo e **trava de 3 Hz** |
| Feedbacks | efeito ativo (por dono **e por modo**), efeito é strobe/pulse/hit, trava ligada, sem conexão |
| Presets | segurar para acender (Strobe/Pulse/**Hit**), alternar, parar tudo, trava de 3 Hz |

## Desenvolvimento

```bash
npm install
npm run build      # gera dist/
npm run test
npm run check
npm run verify     # check + typecheck + testes + build + manifesto
```

O `companion/manifest.json` acompanha a versão do `package.json` e do
`package-lock.json`. Mantenha os três iguais ao publicar: o
`companion-module-build` usa essa versão no pacote final.

O CI roda em todo pull request e em cada push na `master`: formatação/lint,
testes, build, validação do manifesto e empacotamento. Tags `vX.Y.Z` disparam o
workflow **Release**, que publica o `.tgz` e o checksum em uma release do GitHub.

### Qualidade

- **59 testes** automatizados (Vitest), com **95,5% de cobertura de linhas**
  e limites mínimos exigidos no CI.
- Análise de segurança com CodeQL e atualizações automáticas via
  [Dependabot](.github/dependabot.yml).
- Histórico de versões no [CHANGELOG.md](CHANGELOG.md); como contribuir em
  [CONTRIBUTING.md](CONTRIBUTING.md) e relato de vulnerabilidades em
  [SECURITY.md](SECURITY.md).

### Pasta de desenvolvimento do Companion

O Companion lê os módulos de desenvolvimento de uma pasta que **contém** as
pastas dos módulos. Neste projeto:

```
D:\01. PROJETOS\PLUGINS SPRESENTER\companion-dev\
└── companion-module-spresenter-pulse-fx\
    ├── companion\manifest.json
    └── dist\main.js
```

No launcher do Companion: **engrenagem → Advanced Settings → Developer →
Select** e escolha `companion-dev` (a pasta de cima, não a do módulo). Ligue
**Enable Developer Modules** e reinicie a interface.

## Estrutura

| Arquivo | Papel |
|---|---|
| `src/main.ts` | Ciclo de vida, polling e variáveis. |
| `src/api.ts` | Cliente HTTP e normalização da resposta de `state`. |
| `src/payload.ts` | Montagem pura dos corpos de `start` e `stop`. |
| `src/state.ts` | Consultas puras sobre o snapshot (alvo, dono, modo). |
| `src/actions.ts` | Ações e opções dinâmicas de saída/camada. |
| `src/feedbacks.ts` | Feedbacks booleanos. |
| `src/presets.ts` | Botões momentâneos e de alternância. |

## Contrato usado

O módulo só usa as quatro ações públicas do plugin:

- `start` — liga o efeito contínuo.
- `stop` — desliga (sem `force`, preserva o efeito do painel).
- `state` — efeitos ativos, trava, seleção, saídas e camadas.
- `safetyLock` — liga/desliga a trava de 3 Hz (pedido explícito, sem alternância).

Referência completa: [docs/EXTERNAL-API.md](https://github.com/ariellaureanorosas/spresenter-pulse-fx/blob/main/docs/EXTERNAL-API.md).

## Contribuição e segurança

Contribuições são bem-vindas — leia o [guia de contribuição](CONTRIBUTING.md)
e o [Código de Conduta](CODE_OF_CONDUCT.md) antes de abrir uma issue ou pull
request. Para relatar uma vulnerabilidade, siga o [SECURITY.md](SECURITY.md);
não abra uma issue pública.

## Licença

MIT — veja [LICENSE](LICENSE).
