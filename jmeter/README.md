# Teste de carga com JMeter (diferencial)

Teste de performance do WebCom com **1000 requisições HTTP**, como pede o diferencial do enunciado e a seção 3.5 do plano de testes.

## Por que JMeter em Docker com imagem própria

A Apache não publica imagem oficial do JMeter no Docker Hub. As imagens que existem lá (como `justb4/jmeter` e `alpine/jmeter`) são mantidas por terceiros. Avaliamos três caminhos:

| Opção | Por que não / por que sim |
|---|---|
| Imagem pronta de terceiros | Mais rápida, mas roda código que não controlamos nem conseguimos verificar |
| Copiar o JMeter 5.3 do material do curso para dentro da imagem | Exige copiar uma pasta de 144 MB à mão antes de rodar, e ela não pode ir para o repositório |
| **Dockerfile próprio (escolhida)** | Parte da imagem oficial de Java (`eclipse-temurin:21-jre`) e baixa o JMeter 5.6.3 do site da Apache, conferindo o SHA-512 publicado pela própria Apache. Só usa fontes oficiais, o build falha se o arquivo for adulterado, e qualquer pessoa que clonar o repositório roda com um comando |

O script `webcom-carga.jmx` também abre no JMeter 5.3 do curso, para ver o plano na interface gráfica.

## Cenário

| Item | Valor |
|---|---|
| Alvo | https://automationexercise.com |
| Páginas | `GET /` (página inicial) e `GET /products` (lista de produtos), só consulta |
| Usuários virtuais | 10, entrando aos poucos ao longo de 30 s |
| Ciclos por usuário | 50, cada ciclo com as 2 páginas |
| Total | 10 x 50 x 2 = **1000 requisições** |
| Pausa | 1 s entre requisições de cada usuário |
| Validação | Cada resposta precisa conter o texto da página ("Features Items" ou "All Products"); assim, uma página de bloqueio do site conta como erro |

A carga é baixa de propósito: o site é público e compartilhado, e o plano prevê subida gradual com poucos usuários.

## Como rodar

```bash
cd jmeter
docker compose build
docker compose run --rm jmeter
```

O resultado vai para `resultados/`: `webcom-carga.jtl` (uma linha por requisição), `jmeter.log` e o relatório HTML em `resultados/relatorio/index.html`. Antes de rodar de novo, apague `resultados/relatorio`, porque o JMeter não sobrescreve um relatório existente.

Os valores do cenário podem ser trocados na linha de comando, por exemplo `docker compose run --rm jmeter -n -t webcom-carga.jmx -Jusers=5 -Jloops=10 -l resultados/teste.jtl`.

## Resultado (19/12/2026, 23:26 a 23:29 UTC)

| Métrica | Total | `GET /` | `GET /products` |
|---|---|---|---|
| Requisições | 1000 | 500 | 500 |
| Erros | 3 (0,30%) | 1 | 2 |
| Tempo médio | 414 ms | 416 ms | 412 ms |
| Mediana | 329 ms | 330 ms | 328 ms |
| Percentil 90 | 660 ms | | |
| Percentil 95 | 804 ms | 848 ms | 799 ms |
| Percentil 99 | 1185 ms | | |
| Máximo | 1402 ms | 1402 ms | 1388 ms |
| Vazão | 5,9 req/s | 3,0 req/s | 3,0 req/s |

Os 3 erros foram `503 Service Unavailable`, em sequência, entre 23:28:47 e 23:28:49. O site recusou essas requisições por alguns segundos e voltou a responder normalmente em seguida.

**Leitura:** com 10 usuários simultâneos, o WebCom respondeu 95% das requisições em menos de 0,8 s e nenhuma passou de 1,5 s. A taxa de erro de 0,3% veio de uma recusa curta do próprio servidor (503) e não se repetiu. Para essa carga, o desempenho das páginas de consulta é adequado. O teste não mede o fluxo de compra nem cargas maiores, que exigiriam um ambiente próprio, não o site público.
