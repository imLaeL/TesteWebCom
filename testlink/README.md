# Ambiente TestLink (Docker)

Ambiente local do TestLink usado para registrar os casos de teste manuais do WebCom e a execução deles. Substitui o WAMP Server indicado em aula, que só roda no Windows.

- `web`: `php:5.6-apache`. O TestLink 1.9.0 do curso exige PHP 5.x com a extensão `mysql` legada.
- `db`: `mariadb:10.3`, com `sql_mode` vazio por compatibilidade.
- `custom_config.inc.php`: ativa a API XML-RPC do TestLink (`lib/api/xmlrpc.php`), usada para cadastrar e registrar dados por script.

O código do TestLink não está no repositório (código de terceiros, 42 MB).

## Como subir

1. Copie a pasta do TestLink 1.9.0 fornecida no curso (`Sábado 28 (Aula I)/Softwares/testlink-1.9.0`) para `testlink/testlink-1.9.0` (ignorada pelo git).
2. Nesta pasta: `docker compose up -d`.
3. Acesse http://localhost:8080/install e siga o instalador: host do banco `db`, banco `testlink`, usuário administrador do banco `root`/`root`, usuário do TestLink `testlink`/`testlink`.
4. O instalador cria o usuário do banco apenas para `localhost`, mas o PHP conecta a partir de outro container. Libere o acesso:

       docker compose exec db mysql -uroot -proot -e "CREATE USER 'testlink'@'%' IDENTIFIED BY 'testlink'; GRANT ALL ON testlink.* TO 'testlink'@'%';"

5. Entre em http://localhost:8080 com `admin` / `admin`.

## Dados do WebCom

O banco fica no volume Docker `dbdata` e não vai para o repositório. Os dados do WebCom estão exportados em `export/`:

- `webcom-requisitos.xml`: requisitos RF01 a RF04 (importar em Requirements > Import).
- `webcom-casos-de-teste.xml`: os 16 casos com passos e vínculo aos requisitos (importar em Test Specification > Import).
- `webcom-relatorio-execucao.pdf`: relatório de execução do Test Plan "Plano de Testes - WebCom", Build 19/12/2026 (12 Passed, 4 Failed), com as notas de cada execução.

Para usar a API, gere a chave do usuário em "My Settings" > "API interface" > "Generate a new key".

- Parar: `docker compose stop`
- Limitação: sem a extensão GD, os gráficos dos relatórios ficam desativados. Casos de teste, planos, execução e relatórios em tabela funcionam.
