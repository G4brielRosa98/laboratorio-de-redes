# Laboratório de redes

Página que monta uma rede de computadores a partir de algumas escolhas: ambiente, quantidade de redes, equipamento e bloco IPv4.
Ela calcula as sub-redes, mostra a tabela de IPs, desenha a topologia e simula se um computador consegue falar com outro.

## Como abrir

1. Baixe o projeto: no GitHub, clique em **Code → Download ZIP** (ou use `git clone`).
2. Descompacte a pasta.
3. Abra o arquivo `index.html` no navegador.

Não precisa instalar nada.

## Como fazer uma simulação

1. Clique em **Carregar exemplo** (ou preencha o formulário do seu jeito).
2. Clique em **Gerar topologia**.
3. Em **Teste de conexão**, escolha a **Origem** e o **Destino**.
4. Clique em **Simular conexão**.

> Se você mudar alguma opção do formulário, clique em **Gerar topologia** de novo antes de simular. A simulação usa a última topologia gerada.

## Arquivos

- `index.html`: estrutura da página (formulário e áreas de resultado).
- `styles.css`: aparência da página, no computador e no celular.
- `rede.js`: cálculos de rede (sub-redes, máscara, gateway, broadcast e simulação), sem mexer na página.
- `app.js`: lê o formulário, chama os cálculos e mostra os resultados na tela.
- `docs/`: guia do laboratório, com as etapas e o registro de validação.