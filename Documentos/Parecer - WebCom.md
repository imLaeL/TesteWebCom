# Parecer de liberação - WebCom

- **Sistema:** WebCom (https://automationexercise.com)
- **Data:** 19/12/2026
- **Responsáveis:** Isaque Lael de Sena Moreira e Antonio Isaac Vasconcelos Dias
- **Base:** [Plano de Testes - WebCom](<Plano de Testes - WebCom.pdf>), seção 6 (critérios de teste)

## Decisão: REPROVADO

O WebCom **não deve ser liberado para produção** enquanto o defeito [#3](https://github.com/imLaeL/TesteWebCom/issues/3), de severidade alta, estiver aberto.

## Regra aplicada

O plano define:

| Decisão | Condição |
|---|---|
| Aprovado | Nenhum defeito crítico, alto ou médio aberto |
| Aprovado com Ressalvas | Nenhum defeito crítico ou alto aberto, mas há defeitos médios com contorno |
| Reprovado | Há defeito crítico ou alto aberto, ou um requisito não pôde ser validado |

Defeitos de severidade baixa não impedem a aprovação. Há um defeito alto aberto, então a decisão é **Reprovado**.

## Justificativa

1. **Pedido de Rs. 0 é confirmado (#3, alta).** O carrinho aceita quantidade 0 (CT-RF03-04 falhou) e o fluxo de compra não barra esse item em nenhum ponto: o checkout mostra "Total Amount Rs. 0", o pagamento é aceito e o site exibe "Order Placed! Your order has been confirmed!". Um pedido sem nenhuma unidade e sem valor entra como compra confirmada. A falha está no fluxo principal de compra (RF03 e RF04) e não depende de um caso raro: basta digitar 0 no campo de quantidade.
2. **Descrição do produto ausente (#2, média).** O RF02 exige nome, preço e descrição. O site mostra nome e preço, mas não a descrição, em nenhuma tela (CT-RF02-01, 02 e 04 falharam). O usuário ainda consegue pesquisar, ver os detalhes e comprar.
3. **Defeitos baixos e melhoria não bloqueiam.** A API responde HTTP 200 em erro ([#4](https://github.com/imLaeL/TesteWebCom/issues/4)) e envia JSON como `text/html` ([#5](https://github.com/imLaeL/TesteWebCom/issues/5)). A pesquisa sem resultado não mostra mensagem ([#6](https://github.com/imLaeL/TesteWebCom/issues/6)).

## O que funcionou

| Requisito | Resultado |
|---|---|
| RF01 Registro de usuário | 4 de 4 casos passaram: cadastro válido, e-mail duplicado, e-mail inválido e senha ausente |
| RF02 Pesquisa e visualização | 1 de 4: a pesquisa encontra os produtos certos, mas falta a descrição (#2) |
| RF03 Carrinho | 3 de 4: quantidade, preço e total corretos para quantidades válidas; quantidade 0 aceita (#3) |
| RF04 Finalização da compra | 4 de 4: compra concluída, login exigido, endereço e resumo corretos, pagamento vazio bloqueado |

A automação (8 testes E2E e 4 de API em Cypress) passa no Chrome, local e na pipeline. As falhas da pipeline vistas no período vieram do bloqueio do site a servidores do GitHub, não da aplicação.

## Condição para nova avaliação

Corrigir o #3 (recusar quantidade menor que 1 no carrinho e no servidor, e não permitir checkout com total zero) e repetir CT-RF03-04 e o fluxo de compra. Com o #3 corrigido e só o #2 aberto, a decisão passa a **Aprovado com Ressalvas**, desde que a falta de descrição seja aceita como ressalva até a correção.

## Evidências

- Execução manual: [relatório do TestLink](../testlink/export/webcom-relatorio-execucao.pdf) e [prints](evidencias)
- Teste exploratório do pedido com quantidade 0: [checkout com total Rs. 0](evidencias/exploratorio-qtd0-checkout.jpg) e [pedido confirmado](evidencias/exploratorio-qtd0-pedido.jpg)
- Defeitos e melhorias: [GitHub Issues #2 a #6](https://github.com/imLaeL/TesteWebCom/issues)
