# Contribuindo

Obrigado pelo interesse. Ao participar, você concorda com o
[Código de Conduta](CODE_OF_CONDUCT.md).

## Antes de começar

- Para bugs, abra uma issue com as versões do módulo, do Companion, do
  Pulse FX e do Spresenter, e os passos para reproduzir.
- Para vulnerabilidades, **não abra uma issue pública**. Siga a
  [política de segurança](SECURITY.md).
- Nunca cole tokens da API do Spresenter em issues, logs ou commits.
- O repositório é público: faça um fork, crie um branch e abra um pull
  request. Não é preciso pedir acesso.

## Ambiente

Requisitos: Node.js **22.18 ou superior** e npm **10+**. Para validar o
comportamento ao vivo, uma instalação do Bitfocus Companion e do Spresenter
com o Pulse FX 1.4.0 ou superior.

```bash
npm ci

npm run verify        # gate completo: lint, tipos, testes, build e manifesto
npm run check         # Biome: lint + formato (sem escrever)
npm run check:fix     # Biome: aplica correções e formatação
npm run typecheck     # tsc --noEmit (inclui os testes)
npm test              # Vitest
npm run test:coverage # Vitest com cobertura e limites mínimos
npm run build         # compila para dist/
npm run package       # build + pacote .tgz do módulo
```

## Padrões

- Commits no formato Conventional Commits (`feat:`, `fix:`, `chore:`...).
- Toda mudança de comportamento vem com teste. A cobertura mínima é exigida
  no CI; não baixe os limites para fazer o CI passar.
- Mudanças no formato do config exigem script de migração em
  `src/upgrades.ts`, para não quebrar instalações existentes.
- Atualize o `CHANGELOG.md` na seção "Não publicado".
