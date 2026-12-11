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

## Calculadora de potência óptica

Calcula a perda de um enlace de fibra (FTTH) e a potência que chega na ONU, e diz se o enlace passa.
Abra pelo link **Calculadora de potência óptica** no topo do laboratório, ou direto pelo arquivo `fibra.html`.

Valores fixos: fibra 0,35 dB/km, 4 emendas de 0,1 dB, 2 conectores de 0,5 dB e splitter 1:8 de 10,5 dB.
O enlace passa se a ONU receber mais que −27 dBm.

## Arquivos

- `index.html`: estrutura da página (formulário e áreas de resultado).
- `styles.css`: aparência da página, no computador e no celular.
- `rede.js`: cálculos de rede (sub-redes, máscara, gateway, broadcast e simulação), sem mexer na página.
- `app.js`: lê o formulário, chama os cálculos e mostra os resultados na tela.
- `docs/`: guia do laboratório, com as etapas e o registro de validação.
- `fibra.html`: página da calculadora de potência óptica.
- `fibra.js`: lê o formulário da calculadora e mostra o resultado. O cálculo fica no `rede.js`.

## Versão dos arquivos (cache do navegador)

As páginas carregam o CSS e o JavaScript com um número de versão no fim do nome, por exemplo `rede.js?v=10` e `styles.css?v=10`. Esse número faz o navegador baixar o arquivo de novo, em vez de usar uma cópia antiga guardada no cache. Sem ele, o GitHub Pages pode continuar mostrando a versão anterior de um arquivo já atualizado.

**Quando mudar um arquivo `.js` ou `.css`, aumente esse número** (por exemplo, de `?v=10` para `?v=11`) em todas as páginas que carregam o arquivo: `index.html`, `novo.html` e `fibra.html`. Para não se perder, use o mesmo número em todos os arquivos das três páginas.
