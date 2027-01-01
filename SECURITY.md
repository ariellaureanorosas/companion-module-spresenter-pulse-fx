# Política de segurança

## Versões suportadas

| Versão | Suporte |
|---|---|
| 1.x (mais recente) | Correções de segurança |
| < 1.0 | Não suportado |

## Como relatar uma vulnerabilidade

**Não abra uma issue pública.** Use o relato privado do GitHub:

1. Abra <https://github.com/ariellaureanorosas/companion-module-spresenter-pulse-fx/security/advisories/new>
   (ou **Security → Report a vulnerability** no repositório).
2. Se preferir e-mail: **ariellaureanorosas@gmail.com**, com o assunto
   `[companion-module-spresenter-pulse-fx] Relato de segurança`.

Inclua, se possível: versões do módulo, do Companion, do Pulse FX e do
Spresenter; passos para reproduzir; impacto observado; e qualquer evidência
ou log — **sem o token da API**.

## Expectativa de resposta

O recebimento é confirmado em até **7 dias úteis**. A correção e a divulgação
são coordenadas antes de qualquer publicação. Este é um projeto mantido em
regime de melhor esforço, sem SLA contratual.

## Escopo e boas práticas

- O token da API do Spresenter fica no cofre de segredos do Companion, nunca
  no config nem em logs. Trate qualquer vazamento de token como incidente e
  revogue o token no Spresenter.
- O módulo só fala com a API externa do Spresenter no endereço configurado;
  ele não coleta telemetria nem faz outras requisições de rede.
- Instale apenas pacotes `.tgz` das releases oficiais deste repositório.
- Relatos sobre o Companion, o Spresenter ou o Pulse FX devem ir aos
  mantenedores desses projetos.
