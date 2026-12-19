# TesteWebCom

Projeto para conclusão do módulo **Teste de Software para Sistemas Web** (Pós em Desenvolvimento de Aplicações Web, Unipê), Parte II.

- **Dupla:** Isaque Lael de Sena Moreira e Antonio Isaac Vasconcelos Dias
- **Sistema testado (WebCom):** https://automationexercise.com
- **Requisitos:** RF01 Registro de usuário, RF02 Pesquisa e visualização de produtos, RF03 Adição ao carrinho, RF04 Finalização da compra
- **Enunciado:** [Projeto Para Conclusão do Módulo - Parte II [ATUALIZADO].pdf](<Projeto Para Conclusão do Módulo - Parte II [ATUALIZADO].pdf>)

## Onde está cada parte da entrega

| Parte do enunciado | Onde está |
|---|---|
| 1. Plano de testes (escopo, estratégia, cronograma, riscos) | [Documentos/Plano de Testes - WebCom.pdf](<Documentos/Plano de Testes - WebCom.pdf>) |
| 2. Casos de teste manuais (4 por requisito, Gherkin) | [Documentos/Casos de Teste Manuais - WebCom.docx](<Documentos/Casos de Teste Manuais - WebCom.docx>) |
| 3. Automação E2E (2 casos por requisito, Cypress + Page Object) | [cypress/e2e](cypress/e2e) (`rf01` a `rf04`), [cypress/pages](cypress/pages) |
| 4. Testes de backend (API) | [cypress/e2e/api.spec.cy.js](cypress/e2e/api.spec.cy.js) |
| 5. Pipeline (GitHub Actions) | [.github/workflows/ci.yml](.github/workflows/ci.yml) e a aba [Actions](https://github.com/imLaeL/TesteWebCom/actions) |
| 6. Execução dos testes manuais (TestLink) | [testlink/export/webcom-relatorio-execucao.pdf](testlink/export/webcom-relatorio-execucao.pdf) |
| 7. Evidências da execução manual | [Documentos/evidencias](Documentos/evidencias) |
| 8. Bug reports e melhorias | GitHub Issues [#2 a #6](https://github.com/imLaeL/TesteWebCom/issues) (tabela abaixo) |
| 9. Parecer final: **Reprovado** | [Documentos/Parecer - WebCom.md](<Documentos/Parecer - WebCom.md>) |
| 10. Diferencial: teste de carga com JMeter (1000 requisições, Docker) | [jmeter](jmeter): script `webcom-carga.jmx`, [resultado e decisões](jmeter/README.md), relatório HTML em `jmeter/resultados/relatorio` |
| Transcrição da conversa com o Claude | [Documentos/conversa-claude.md](Documentos/conversa-claude.md) e [Documentos/prompts.md](Documentos/prompts.md) |

## Resultado da execução manual

16 casos executados no Google Chrome em 19/12/2026 e registrados no TestLink (Test Plan "Plano de Testes - WebCom", Build 19/12/2026): **12 Passed e 4 Failed**.

| Requisito | Casos | Passed | Failed |
|---|---|---|---|
| RF01 Registro | CT-RF01-01 a 04 | 4 | 0 |
| RF02 Pesquisa | CT-RF02-01 a 04 | 1 | 3 (CT-RF02-01, 02 e 04, issue #2) |
| RF03 Carrinho | CT-RF03-01 a 04 | 3 | 1 (CT-RF03-04, issue #3) |
| RF04 Finalização | CT-RF04-01 a 04 | 4 | 0 |

No TestLink, os casos têm o ID `WC-n`: WC-1 a WC-4 são do RF01, WC-5 a WC-8 do RF02, WC-9 a WC-12 do RF03 e WC-13 a WC-16 do RF04. Os casos e os requisitos também estão em XML em [testlink/export](testlink/export), e a pasta [testlink](testlink) tem o ambiente Docker para subir o TestLink.

## Bug reports e melhorias

Abertos no modelo do slide 6.1 (Bug Report) da Aula I.

| Issue | Tipo | Severidade | Origem |
|---|---|---|---|
| [#2 Descrição do produto não é exibida](https://github.com/imLaeL/TesteWebCom/issues/2) | Bug | Medium | CT-RF02-01, 02 e 04 |
| [#3 Quantidade zero é aceita e gera pedido de Rs. 0](https://github.com/imLaeL/TesteWebCom/issues/3) | Bug | High | CT-RF03-04 e teste exploratório |
| [#4 Status HTTP 200 em respostas de erro](https://github.com/imLaeL/TesteWebCom/issues/4) | Bug | Low | Testes de API |
| [#5 JSON enviado com Content-Type text/html](https://github.com/imLaeL/TesteWebCom/issues/5) | Bug | Low | Testes de API |
| [#6 Pesquisa sem resultado não exibe mensagem](https://github.com/imLaeL/TesteWebCom/issues/6) | Melhoria | Low | CT-RF02-03 |

## Testes automatizados

| Spec | Casos |
|---|---|
| `rf01-registro.spec.cy.js` | CT-RF01-01 cadastro válido, CT-RF01-02 e-mail já existente |
| `rf02-pesquisa.spec.cy.js` | CT-RF02-01 pesquisa por nome, CT-RF02-04 detalhes do produto |
| `rf03-carrinho.spec.cy.js` | CT-RF03-01 um produto, CT-RF03-02 quatro unidades |
| `rf04-checkout.spec.cy.js` | CT-RF04-01 compra concluída, CT-RF04-03 endereço e resumo do pedido |
| `api.spec.cy.js` | API-01 lista de produtos, API-02 pesquisa, API-03 criar e verificar login, API-04 login inválido |

Os testes criam as próprias contas pela API e apagam no final, então podem rodar várias vezes. A descrição do produto não é conferida na automação porque o site não a exibe (issue #2).

### Como rodar

Requer Node 22 (versão em `.nvmrc`) e Google Chrome.

```bash
nvm use
npm ci
npx cypress run --browser chrome   # todos os testes, sem interface
npx cypress open                   # interface do Cypress
```

A pipeline roda os mesmos testes no Chrome a cada push e pull request. O site tem proteção contra robôs e às vezes barra os servidores do GitHub, respondendo `403 Forbidden` ou uma página de espera "One moment, please..." no lugar do site. Quando isso acontece, todos os testes falham juntos e basta rodar o job de novo.
