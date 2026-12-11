# Laboratório de redes

Você vai construir uma página que recebe a configuração de uma rede de computadores e gera um diagrama, uma lista de endereços IPv4 e uma simulação de comunicação. Ao longo do projeto, você vai praticar HTML5, CSS e JavaScript no navegador e aprender como equipamentos, sub-redes e gateways influenciam o caminho do tráfego.

## Como trabalhar com o agente

1. Salve este arquivo em `docs/laboratorio-de-redes.md` no seu repositório. Abra a raiz do projeto no VS Code e cole o prompt de acompanhamento no chat do agente.
2. Trabalhe na primeira etapa pendente. Cada etapa indica o que você escreve, o que o agente pode implementar e como os dois conferem o resultado.
3. Quando salvar sua parte, diga **pronto para revisar**. Se travar, diga **travei** e envie o código em que está trabalhando ou a mensagem de erro.
4. Quando o agente pedir um teste no navegador, informe o que você fez e o que apareceu. O agente revisa o código, pede correções quando necessário e atualiza este arquivo após verificar a etapa.
5. Ao voltar em outra sessão, diga **continue de onde paramos**. O agente retoma pela lista de progresso, pelo registro e pelos arquivos atuais.

Use HTML, CSS e JavaScript puro. Uma estrutura inicial possível é `index.html`, `styles.css` e `app.js`. Se esses arquivos já existirem, reaproveite o que fizer sentido. Abra a página no navegador durante o desenvolvimento e use a aba **Console** das ferramentas de desenvolvedor para conferir erros e resultados.

## O que a página deve fazer

| Entrada | Opções |
| --- | --- |
| Ambiente | Só intranet ou com acesso à internet |
| Organização | Rede única ou redes separadas |
| Redes | Nome e quantidade de computadores por rede |
| Comunicação entre redes | Permitir tráfego ou manter isoladas |
| Equipamento de acesso | Switch, hub ou roteador |
| Bloco de endereços | IPv4 privado em CIDR, com `192.168.10.0/24` como exemplo |

A saída mostra um diagrama com os equipamentos e computadores, uma tabela com um IP por computador e um teste de conexão entre dois computadores ou de um computador até a internet. Nesta versão, trabalhe com até quatro redes de um a 128 computadores cada, prefixos privados de `/8` a `/30` e uma regra de comunicação que vale nos dois sentidos entre as redes.

### Regras da simulação

| Situação | Comportamento esperado |
| --- | --- |
| Dois computadores na mesma rede | Podem se comunicar pelo segmento local. |
| Redes separadas e tráfego permitido | Há um roteador com uma interface em cada rede. |
| Redes separadas e isoladas | Sem roteador, os segmentos ficam fisicamente separados no modelo. Com roteador, uma regra simulada de firewall bloqueia o tráfego entre eles. |
| Cenário com internet | Há um roteador com saída para a internet. O acesso externo é simulado, inclusive para redes isoladas entre si. |
| Cenário só intranet | A simulação bloqueia o acesso à internet. A comunicação interna segue a regra do cenário. |
| Switch ou hub | Cada rede tem seu próprio equipamento. O switch encaminha quadros para a porta correspondente quando conhece o destino. O hub repete o sinal no segmento. O simulador não calcula colisões nem desempenho. |
| Roteador como equipamento de acesso | Represente portas LAN com switch integrado e uma interface com IP por sub-rede. |

Inclua um roteador quando ele for escolhido como equipamento de acesso, quando houver acesso à internet ou quando duas ou mais redes precisarem se comunicar. Reserve um IP de gateway por rede somente quando houver roteador.

## Progresso

- [x] E0 — Abrir o projeto e rodar a primeira página
- [x] E1 — Montar o formulário e a área de resultados
- [x] E2 — Estilizar a página para desktop e celular
- [x] E3 — Ler e validar o formulário com JavaScript
- [x] E4 — Endereçar computadores em uma rede fixa
- [x] E5 — Calcular sub-redes de tamanhos diferentes
- [x] E6 — Gerenciar várias redes e gerar a tabela de IPs
- [x] E7 — Desenhar a topologia a partir do cenário
- [x] E8 — Simular a comunicação de origem a destino
- [x] E9 — Conferir o fluxo completo e atualizar o README
- [x] E10 — Criar a página da calculadora de potência óptica

## Etapas

### E0 — Abrir o projeto e rodar a primeira página

- **Você escreve.** Abra o repositório já existente no VS Code. Crie ou adapte a página inicial com um título e o vínculo para a folha de estilos e o script. Abra a página no navegador e confirme que o título aparece.
- **O agente faz.** Examina a estrutura, o README e o resultado de `git status --short`. Identifica os arquivos que serão aproveitados e confere se os caminhos do CSS e do script estão corretos.
- **Pronto quando.** Você consegue editar o título, recarregar e ver a mudança. A página carrega sem erros de arquivo ausente no console.

### E1 — Montar o formulário e a área de resultados

- **Você escreve.** Monte o HTML semântico do formulário. Use `label` nos campos, `fieldset` e `legend` nos grupos de opções e um botão `type="submit"`. Comece com os campos de uma rede e inclua as opções de ambiente, organização, comunicação, equipamento e bloco IPv4.
- **O agente faz.** Pode criar a estrutura da área de resultados com seções para topologia, endereços e teste de conexão. Revisa se o formulário usa nomes de campos consistentes e se os rótulos estão associados aos controles.
- **Pronto quando.** É possível preencher o formulário pelo teclado e cada grupo de rádio permite uma única escolha. O botão **Gerar topologia** fica no formulário e a área de resultados tem títulos identificáveis.

### E2 — Estilizar a página para desktop e celular

- **Você escreve.** Faça o layout em duas colunas com CSS Grid ou Flexbox. Deixe o formulário à esquerda e os resultados à direita. Use uma media query para empilhar as seções em telas estreitas.
- **O agente faz.** Pode ajudar com os estilos compartilhados de campos, botões e foco de teclado. Revisa o layout em conjunto com você e ajuda a localizar a regra que causa quebra ou rolagem lateral.
- **Pronto quando.** As duas seções ficam lado a lado no desktop e empilhadas em uma largura próxima de 390 px. Campos e botão cabem na tela. O foco de teclado é visível.

### E3 — Ler e validar o formulário com JavaScript

- **Você escreve.** Capture o evento `submit`, use `preventDefault()` e leia os campos. Monte um objeto com ambiente, equipamento, regra de comunicação, bloco IPv4 e uma lista de redes. Converta a quantidade em número e valide se é um inteiro entre 1 e 128. Exiba um resumo das escolhas.
- **O agente faz.** Pode implementar a área de mensagens de erro e preparar o elemento que recebe o resumo. Revisa a conversão de texto em número e a validação no JavaScript, além dos limites do campo HTML.
- **Pronto quando.** Um envio válido atualiza o resumo sem recarregar a página. Nome em branco, quantidade vazia, zero, valor negativo, decimal ou acima de 128 não geram um cenário. O console fica sem erros de execução.

Um formato de dados possível para testar a leitura do formulário.

```javascript
{
  ambiente: "internet",
  equipamento: "switch",
  comunicacao: "isoladas",
  bloco: "192.168.10.0/24",
  redes: [{ nome: "Desenvolvimento", computadores: 8 }]
}
```

### E4 — Endereçar computadores em uma rede fixa

- **Você escreve.** Crie uma função que recebe a quantidade de computadores e a informação de roteador presente ou ausente. Para praticar, use apenas `192.168.10.0/24` nesta etapa. Calcule os IPs dos computadores em sequência e devolva os dados para a página.
- **O agente faz.** Pode criar a primeira tabela HTML e ligar a saída da sua função à tabela. Demonstra como chamar a função isoladamente no console para depurar.
- **Pronto quando.** Para três computadores com roteador, o gateway é `192.168.10.1` e os computadores recebem `.2`, `.3` e `.4`. Sem roteador, os computadores recebem `.1`, `.2` e `.3`. Os endereços `.0` e `.255` ficam reservados para rede e broadcast.

### E5 — Calcular sub-redes de tamanhos diferentes

- **Você escreve.** Implemente o cálculo do menor tamanho de sub-rede que comporta os computadores, o gateway quando existir e os dois endereços reservados. Depois, aloque as redes em ordem de tamanho, da maior para a menor. Calcule prefixo, máscara, gateway, broadcast e IPs de cada computador. Separe os cálculos do código que mexe no HTML.
- **O agente faz.** Pode implementar funções pequenas para converter IPv4 entre texto e número e validar o CIDR de entrada. Ajuda você a testar o cálculo com dados fixos antes de ligá-lo ao formulário.
- **Pronto quando.** Em `192.168.10.0/24`, oito computadores com gateway cabem em `192.168.10.0/28`, e quatro com gateway cabem em `192.168.10.16/29`. Inverter a ordem das redes nos dados de teste mantém a alocação por tamanho e devolve o resultado na ordem solicitada. Duas estações sem gateway cabem em `172.16.8.0/30`. Com gateway, esse mesmo bloco fica pequeno e o cálculo sinaliza o erro. Rejeite octeto fora de 0 a 255, prefixo inválido, bloco público e endereço inicial que não seja o endereço de rede.

Pense em blocos com quantidade de endereços igual a uma potência de dois. Para oito PCs com gateway, são necessários 11 endereços incluindo rede e broadcast. O primeiro tamanho que comporta 11 é 16, equivalente a `/28`. O bloco informado precisa estar inteiramente dentro de `10.0.0.0/8`, `172.16.0.0/12` ou `192.168.0.0/16`. Prefira aritmética comum com `Number` para evitar a conversão para inteiro com sinal dos operadores bit a bit do JavaScript.

### E6 — Gerenciar várias redes e gerar a tabela de IPs

- **Você escreve.** Use um array para inserir e remover redes na interface. Em rede única, mostre um grupo e oculte a regra entre redes. Em redes separadas, aceite de dois a quatro grupos. Valide as quantidades e exija nomes diferentes após remover espaços das pontas e ignorar maiúsculas. Faça o botão **Gerar topologia** enviar os dados ao cálculo.
- **O agente faz.** Pode criar a função que aplica as regras de presença do roteador e atualizar a tabela de IPs para várias redes. Revisa com você como limpar a tabela a cada resultado válido e como inserir nomes digitados como texto no DOM.
- **Pronto quando.** É possível gerar o cenário de duas redes, adicionar uma terceira e removê-la. A tabela lista todos os computadores com nome, rede, IPv4/prefixo e gateway quando houver. Os detalhes de cada rede incluem máscara e broadcast. Nenhum IP se repete e gerar de novo não duplica linhas. Uma entrada inválida exibe erro e não substitui o último resultado válido.

### E7 — Desenhar a topologia a partir do cenário

- **Você escreve.** Crie os nós dos equipamentos e PCs usando JavaScript e ligue-os visualmente com CSS. Use os mesmos dados que alimentam a tabela. Ao regenerar, substitua o desenho anterior. Para redes grandes, pode mostrar dois PCs e a quantidade restante, mantendo todos os IPs na tabela.
- **O agente faz.** Pode preparar os estilos compartilhados dos nós e das linhas. Revisa se os rótulos e as conexões refletem o modelo, inclusive quando as redes não têm ligação entre si.
- **Pronto quando.** No exemplo com internet e switches, o desenho liga internet ao roteador, roteador aos switches e cada switch aos PCs da sua rede. Com intranet, duas redes isoladas e hubs, o desenho mostra dois segmentos independentes, cada um com seu hub. Os IPs desenhados coincidem com a tabela.

### E8 — Simular a comunicação de origem a destino

- **Você escreve.** Crie uma função que recebe origem, destino e cenário e devolve se a conexão é permitida, o motivo e o caminho quando houver. Cubra PCs na mesma rede, PCs em redes diferentes e internet como destino. Trate a escolha do mesmo PC como comunicação local no próprio dispositivo.
- **O agente faz.** Pode montar os seletores de origem e destino, ligar o botão **Simular conexão** à sua função e preparar a exibição da resposta.
- **Pronto quando.** Dois PCs na mesma rede se comunicam. PCs em redes diferentes têm o tráfego bloqueado no cenário isolado e permitido quando a regra muda e a topologia é gerada novamente. A internet funciona como destino apenas no cenário com acesso externo. O resultado indica se o tráfego passa pelo equipamento local e pelo roteador, quando aplicável.

### E9 — Conferir o fluxo completo e atualizar o README

- **Você escreve.** Adicione a ação **Carregar exemplo** com 8 PCs na rede Desenvolvimento e 4 na rede Visitantes, usando switches, redes isoladas, acesso à internet e o bloco `192.168.10.0/24`. Escreva no README como abrir a página e como repetir uma simulação. Se quiser praticar Git, revise o diff e faça o commit na sua branch.
- **O agente faz.** Revisa o diff, executa as verificações disponíveis no projeto e confere os cenários abaixo com você. Pode corrigir problemas em sua parte e indicar os ajustes que cabem a você.
- **Pronto quando.** O exemplo pode ser carregado após editar a configuração. Formulário, diagrama, tabela e simulação correspondem ao mesmo cenário. Os cenários de conferência foram executados e o README permite que outra pessoa abra a página.

### E10 — Criar a página da calculadora de potência óptica

Pedido do José: levar a calculadora do repositório `calculadora-potencia` para o laboratório, numa página própria, ligada à página de redes por links. A calculadora faz o orçamento de potência de um enlace de fibra óptica (FTTH): soma as perdas do caminho e diz se a potência que chega na ONU é suficiente.

- **Você escreve.** Crie `fibra.html` com o mesmo `styles.css`, um formulário com potência da OLT (dBm) e distância da fibra (km), cada campo com o seu `label`, e um botão `type="submit"`. Em `rede.js`, crie `calcularPotenciaOptica(potenciaOlt, distanciaKm)`, sem acessar o DOM, que devolve as perdas da fibra, das emendas, dos conectores e do splitter, a perda total, a potência na ONU e se o enlace passa. Use os valores da tabela abaixo em constantes com nome e acrescente a função ao `module.exports`. Crie um script próprio para a página, como `fibra.js`, que lê o formulário, valida os campos, chama o cálculo e mostra o resultado com duas casas decimais. Coloque links de `index.html` e de `novo.html` para `fibra.html`, e outro de `fibra.html` de volta para `index.html`. Acrescente a nova página ao README.
- **O agente faz.** Pode preparar a área de resultado e os estilos compartilhados da página. Compara o cálculo com a saída da `calculadora-potencia` para as mesmas entradas, roda os casos de borda no Node e revisa os links e o console das três páginas.
- **Pronto quando.** Com 5 dBm e 3 km, a página mostra fibra 1,05 dB, emendas 0,40 dB, conectores 1,00 dB, splitter 10,50 dB, perda total 12,95 dB, potência na ONU −7,95 dBm e "Enlace OK". Com 5 dBm e 60 km, a potência na ONU é −27,90 dBm e o enlace é reprovado. Com −15,1 dBm e 0 km, a potência na ONU é exatamente −27,00 dBm e o enlace é reprovado, porque o limite exige um valor maior que −27. Os mesmos casos dão o mesmo resultado em `node potencia.js` no repositório `calculadora-potencia`. Campo vazio, texto e distância negativa mostram erro e não substituem o último resultado. Os links levam de `index.html` e de `novo.html` até `fibra.html` e de `fibra.html` de volta a `index.html`, e o console das três páginas fica sem erros.

| Item | Conta | Valor usado |
| --- | --- | --- |
| Fibra | distância × perda por km | 0,35 dB/km |
| Emendas | 4 emendas × perda por emenda | 0,1 dB cada |
| Conectores | 2 conectores × perda por conector | 0,5 dB cada |
| Splitter 1:8 | valor fixo | 10,5 dB |

Perda total = fibra + emendas + conectores + splitter. Potência na ONU = potência da OLT − perda total. O enlace passa quando a potência na ONU é maior que −27 dBm. A potência da OLT pode ser negativa, e a distância pode ser zero. A página de fibra não deve carregar `app.js`, que procura elementos que só existem em `index.html`. Use `toFixed(2)` só para exibir o valor e compare com −27 usando o número calculado.

## Cenários para a conferência final

| Cenário | O que conferir |
| --- | --- |
| Exemplo com duas redes isoladas e internet | Desenvolvimento tem `192.168.10.0/28`, gateway `.1` e PCs `.2` a `.9`. Visitantes tem `192.168.10.16/29`, gateway `.17` e PCs `.18` a `.21`. Os PCs das duas redes chegam à internet. O tráfego entre as redes é bloqueado. |
| Mesmo exemplo, liberando tráfego entre redes | Depois de gerar a topologia, a simulação de um PC de Desenvolvimento para um PC de Visitantes passa pelo roteador. |
| Intranet única com switch | Os PCs se comunicam no switch. A tabela deixa o gateway vazio e o teste até a internet é bloqueado. |
| Dois segmentos de intranet, isolados, com hub | Cada segmento tem seu próprio hub. A simulação entre os segmentos é bloqueada. |
| Duas estações em `172.16.8.0/30` | Com switch e sem roteador, os IPs `.1` e `.2` cabem. Ao escolher roteador, o cálculo informa que o bloco é pequeno. |
| Entrada inválida e tela estreita | Quantidade inválida ou CIDR inválido gera mensagem. Em tela de 390 px, formulário e resultados continuam utilizáveis. |

## Registro de validação

Ao concluir uma etapa, o agente marca o item em **Progresso** e acrescenta uma linha aqui. Use o formato abaixo com os dados reais. Para uma etapa interrompida após alterações ou com um bloqueio, registre o que falta e mantenha a caixa desmarcada.

| Etapa | Data | Arquivos e evidência | Pendência, se houver |
| --- | --- | --- | --- |
| E0 | 2026-12-08 | `index.html`, `styles.css`, `app.js` criados na raiz. Revisão do código: `<link href="styles.css">` e `<script src="app.js" defer>` apontam para arquivos existentes; `meta charset` e `viewport` presentes. Teste manual relatado pelo usuário: `h1` aparece em vermelho, o `console.log` aparece no Console sem erros e a mudança no texto do `h1` aparece após recarregar. | — |
| E1 | 2026-12-08 | `index.html`: `form#form-rede` com fieldsets/legends para ambiente, organização, comunicação e equipamento (rádios com `name` comum e opção `checked`), fieldset Rede (`nome-rede`, `computadores` com `min=1 max=128`), campo `bloco` e botão submit "Gerar topologia" dentro do form. Área `#resultados` com seções Topologia, Endereços IPv4 e Teste de conexão (feita pelo agente). Revisão: todo `label for` aponta para um `id` existente, sem ids repetidos. Teste manual relatado pelo usuário: navegação por Tab, setas trocam a opção e só uma fica marcada por grupo; o botão envia o formulário (recarga esperada até a E3). | Sugestões opcionais: acento em "Organização" na legend; indentação do bloco IPv4/botão. |
| E2 | 2026-12-08 | `styles.css`: `.layout` em grid `1fr 2fr` com `gap`, e `@media (max-width: 700px)` com uma coluna (usuário); `box-sizing`, campos, botão e `:focus-visible` (agente). Prints com o Edge sem janela: formulário e resultados lado a lado em 1280 px; empilhados e sem transbordar num iframe de 390 px. Teste manual relatado pelo usuário: contorno amarelo de foco visível ao navegar com Tab; em 390 px, sem rolagem lateral. | — |
| E3 | 2026-12-08 | `app.js`: ouvinte de `submit` com `preventDefault()`, leitura dos rádios com `:checked`, nome com `trim()`, validação da quantidade (vazia → inteira → 1 a 128) com erros acumulados em array e `return`, objeto `cenario` no formato do guia, resumo em lista com `textContent` (usuário). `index.html`: `novalidate` no form (usuário); `#mensagens` com `role="alert"` e seção `#resumo` (agente). `app.js`/`styles.css`: `mostrarErros`/`limparErros` e estilo da caixa de erro (agente). `node --check app.js` sem erros; página carregada no Edge sem janela, com o Console sem erros. Teste manual relatado pelo usuário: envio válido atualiza o resumo sem recarregar; nome vazio, quantidade vazia, 0, -3, 2.5 e 200 exibem erro e não geram resumo. | O bloco IPv4 ainda não é validado (previsto na E5). |
| E4 | 2026-12-09 | `app.js`: `enderecarRede(quantidade, temRoteador)` devolve `{ gateway, computadores: [{ nome, ip }] }`, sem acessar o DOM (usuário). `mostrarTabelaEnderecos` e `criarCelula`, ligação ao submit com regra provisória de roteador (`equipamento === "roteador"` ou ambiente com internet) e estilos da tabela em `styles.css` (agente). Node: `(3, true)` → gateway `.1`, PCs `.2`–`.4`; `(3, false)` → gateway `null`, PCs `.1`–`.3`; `(128, true)` termina em `.129`; `(128, false)` termina em `.128`. Print no Edge sem janela: com internet e 3 PCs, tabela com PC1–PC3 em `.2`–`.4` e gateway `.1`. Teste manual relatado pelo usuário no Console: os mesmos resultados para `(3, true)` e `(3, false)`; no navegador, a tabela aparece correta e gerar de novo não repete linhas. | Regra completa de presença do roteador fica para a E6. |
| E5 (parcial) | 2026-12-09 | `rede.js` criado e incluído antes de `app.js` em `index.html`. Agente: `ipParaNumero`, `numeroParaIp` e `validarCidr`; no Node, rejeitam octeto acima de 255, prefixo /7 e /31, endereço que não é de rede (`192.168.10.5/24`), bloco público (`8.8.8.0/24`), `172.16.0.0/8` e formato sem prefixo. Usuário: `calcularTamanhoSubRede`; no Node e no Console, `(8, true)` → 16 e /28, `(4, true)` → 8 e /29, `(2, false)` → 4 e /30, `(2, true)` → 8 e /29; limites `(13, true)` → /28, `(14, true)` → /27, `(127, false)` → /24. Usuário (2026-12-09): `detalharSubRede(inicio, computadores, temRoteador)`; no Node e no Console, `192.168.10.0` com 8 e roteador → /28, `.240`, gw `.1`, bc `.15`, PCs `.2`–`.9`; `192.168.10.16` com 4 e roteador → /29, `.248`, gw `.17`, bc `.23`, PCs `.18`–`.21`; `172.16.8.0` com 2 sem roteador → /30, `.252`, sem gw, bc `.3`, PCs `.1`–`.2` (previsto corretamente pelo usuário). | Falta: alocar várias redes por tamanho mantendo a ordem pedida e sinalizar bloco pequeno. |
| E5 | 2026-12-09 | `rede.js`: `alocarSubRedes(blocoTexto, redes, temRoteador)` valida com `validarCidr`, ordena por tamanho (maior primeiro), guarda a posição original e sinaliza bloco pequeno (usuário). Node: `192.168.10.0/24` com Visitantes(4) e Desenvolvimento(8), com roteador → Visitantes `.16/29` (gw `.17`, bc `.23`, PCs `.18`–`.21`) e Desenvolvimento `.0/28` (gw `.1`, bc `.15`, PCs `.2`–`.9`), devolvidos na ordem pedida nas duas ordens de entrada, e a lista original não é alterada; `172.16.8.0/30` com 2 PCs sem roteador → `.1` e `.2`, com roteador → erro de bloco pequeno; `8.8.8.0/24` → erro de bloco público; `/28` cheio com 8 PCs e gateway cabe, mas uma segunda rede dá erro; 4 redes em `10.0.0.0/24` sem nenhum IP repetido. Teste manual relatado pelo usuário no Console: os 4 casos da tarefa com o resultado esperado. | O cálculo ainda não está ligado ao formulário (previsto na E6). |
| E6 (parcial) | 2026-12-10 | Agente: `precisaDeRoteador(cenario)` em `rede.js` (6 casos conferidos no Node) e `mostrarSubRedes`/`criarTabela` em `app.js` (print com Desenvolvimento `.0/28` e Visitantes `.16/29`, máscara e broadcast corretos). Usuário: `#lista-redes`, `#adicionar-rede` e `#grupo-comunicacao` em `index.html`; array `redes` com `lerRedesDaTela`/`desenharRedes`, Adicionar até 4, Remover só acima de 2, troca de organização em `app.js`; `[hidden] { display: none !important; }` em `styles.css`, que corrige o botão Adicionar visível em Rede única (`display: block` anulava o `hidden`). Roteiro automático no Edge sem janela: único → 1 grupo, sem Adicionar e sem Comunicação; separadas → 2 grupos; 3 cliques → 4 grupos e Adicionar oculto; remover → 3 grupos e nomes preservados; de volta a único → 1 grupo. Teste manual relatado pelo usuário: os mesmos comportamentos. | Falta: ler e validar várias redes no submit (nomes distintos, quantidades), ligar `alocarSubRedes` e `mostrarSubRedes` ao botão e manter o último resultado válido diante de erro. |
| E6 | 2026-12-10 | `app.js`: submit reescrito pelo usuário; ele valida cada rede (nome, quantidade e nome repetido com `trim` + minúsculas usando `Set`), monta o `cenario`, chama `precisaDeRoteador` e `alocarSubRedes`, e só atualiza o resumo (com "Roteador: sim/não") e `mostrarSubRedes` depois de sucesso; `enderecarRede` removida (usuário); `mostrarTabelaEnderecos` removida (agente). Roteiro automático no Edge sem janela, bloco `192.168.10.0/24`: separadas Dev 8 + Vis 4 com internet → 12 linhas, `.0/28` gw `.1` e `.16/29` gw `.17`; + Lab 2 → 14 linhas, Lab `.24/29`; remover Lab e gerar duas vezes → 12 linhas nas duas; "  desenvolvimento " → erro de nome repetido e tabela anterior mantida; `172.16.8.0/30` → erro de bloco pequeno e tabela mantida; rede única, intranet, switch, 3 PCs → `.0/29`, gateway "—"; 0 IPs repetidos em todos os casos. Teste manual relatado pelo usuário: os mesmos resultados. | Bloco vazio usa `192.168.10.0/24` como padrão (decisão do usuário: é o mesmo exemplo do placeholder, a página funciona sem que a pessoa conheça o formato, o resumo mostra o bloco usado e uma entrada digitada e inválida continua gerando erro). |
| E7 | 2026-12-10 | `styles.css`: estilos de nós, linhas e segmentos, com a estrutura esperada documentada em comentário (agente). `app.js`: `criarNo`, `criarLinha` e `desenharTopologia(cenario, subRedes, temRoteador)` chamada após `mostrarSubRedes`, usando os mesmos `subRedes` da tabela (usuário). `index.html`: dica "Vazio: usa 192.168.10.0/24" (usuário). Roteiro automático no Edge sem janela: internet, isoladas, switch, Dev 8 + Vis 4, gerado 2x → 1 topologia, Internet → Roteador (interfaces `.1` e `.17`, aviso de firewall) → 2 switches, PCs `.2`, `.3` +6 e `.18`, `.19` +2; intranet, isoladas, hub → sem internet e sem roteador, 2 segmentos `isolados`, cada um com o seu hub; 0 IPs desenhados fora da tabela nos dois casos. Teste manual relatado pelo usuário: os testes 1 e 2, rede única com roteador mostrando "Portas LAN", 2 PCs e "+1 PCs", e regeneração substituindo o desenho. | — |
| E8 | 2026-12-10 | `rede.js`: `nomeDoEquipamento` e `simularConexao(origem, destino, cenario)` com 7 regras em ordem (mesmo PC, internet sem/com acesso, mesma rede, sem roteador, firewall, roteador) (usuário). `index.html`/`app.js`/`styles.css`: seletores Origem/Destino agrupados por rede (com a opção Internet), botão "Simular conexão", `prepararSimulacao` chamado ao fim do submit e `mostrarResultadoConexao` com motivo e caminho (agente). Node: 11 casos, 0 falhas, incluindo hub, intranet com hub isolado (sem roteador), intranet com permitir (roteador sem internet) e roteador como equipamento. Roteiro automático no Edge sem janela: controles ocultos antes de gerar; Dev→Dev permitido pelo switch; Dev→Vis isoladas bloqueado no roteador; após mudar para permitir e regerar (resultado limpo), Dev→Vis permitido via roteador e Switch (Visitantes); internet permitida e bloqueada após regerar com intranet; mesmo PC local. Teste manual relatado pelo usuário: os mesmos 6 resultados. | A simulação usa o cenário da última topologia gerada (comportamento intencional). |
| E9 | 2026-12-10 | Usuário: botão "Carregar exemplo" (`index.html`/`app.js`), que marca os rádios, substitui `redes`, chama `desenharRedes`, preenche o bloco e limpa os erros, sem gerar sozinho (decisão do usuário: a pessoa vê e ajusta o exemplo antes de gerar); `README.md` reescrito (o que faz, como abrir, como simular, arquivos); `small { display: block }` para a dica do bloco não ficar colada ao botão. Agente: `node --check` em `app.js` e `rede.js` sem erros; roteiro automático no Edge sem janela com os 6 cenários da conferência final, 12/12 verificações OK: exemplo restaurado após editar tudo; Dev `.0/28` gw `.1` PCs `.2`–`.9` e Vis `.16/29` gw `.17` PCs `.18`–`.21`; diagrama com internet, roteador e 2 switches e IPs iguais à tabela; as duas redes chegam à internet e o tráfego entre elas é bloqueado; ao permitir e regerar, Dev→Vis passa pelo roteador; intranet única com gateway vazio, PCs pelo switch e internet bloqueada; dois segmentos com hub próprio, bloqueados entre si; `172.16.8.0/30` com `.1`/`.2` sem roteador e erro de bloco pequeno com roteador (último resultado mantido); quantidade 0 e CIDR `192.168.10.300/24` geram mensagem. Iframe de 390 px com o exemplo gerado: sem rolagem lateral, topologia inteira, tabelas rolando só dentro da própria área. Teste manual relatado pelo usuário: "Carregar exemplo" restaura tudo depois de mudar a configuração; dica abaixo do campo de bloco. | — |
| E10 (parcial) | 2026-12-11 | `rede.js`: constantes `PERDA_POR_KM`, `QUANTIDADE_EMENDAS`, `PERDA_POR_EMENDA`, `QUANTIDADE_CONECTORES`, `PERDA_POR_CONECTOR`, `PERDA_SPLITTER`, `LIMITE_ONU` e `calcularPotenciaOptica(potenciaOlt, distanciaKm)`, que devolve as perdas, `potenciaOnu` e `enlaceOk` sem arredondar e está no `module.exports` (usuário). Node: saída formatada com `toFixed(2)` idêntica à de `node potencia.js` da `calculadora-potencia` em 8 casos, com 0 diferenças: (5, 3) → −7,95 dBm OK; (5, 60) → −27,90 reprovado; (−15,1, 0) → −27,00 reprovado (valor bruto exatamente −27); (5, 57) → −26,85 OK; (5, 58) → −27,20 reprovado; (3,5, 12,4), (−2, 0,5) e (0, 0) iguais. Teste manual relatado pelo usuário no Console: (5, 3) → −7,95 e true; (5, 60) → −27,9 e false; previsão correta do caso (−15,1, 0). | Feito em 2026-12-11, pelo agente a pedido do usuário (que não estava conseguindo criar arquivos): esqueleto de `fibra.html` (sem `app.js`, `form#form-fibra` com `potencia-olt` e `distancia` com `step="any"`, `section#resultado-fibra` vazia, link de volta), `fibra.js` só com `console.log` e links para `fibra.html` em `index.html` e `novo.html`; as três páginas carregam no Edge sem janela sem erros no console. Depois: área de resultado em `fibra.html` (`#mensagens-fibra`, `.premissas`, `#fibra-vazio`, tabela com `#valor-*`, `#valor-onu`, `#veredito`) e estilos em `styles.css` (agente); `fibra.js` com `formatar`, `mostrarErrosFibra`, `lerNumero` (vazio e não numérico), distância negativa, `calcularPotenciaOptica` e troca das classes `ok`/`reprovado` (usuário). Roteiro automático no Edge sem janela, 6/6 casos da tarefa OK: (5, 3) → 1,05/0,40/1,00/10,50/12,95 dB e −7,95 dBm, verde; (5, 60) → −27,90 dBm, vermelho; (−15,1, 0) → −27,00 dBm, vermelho; potência vazia e distância −1 → erro, resultado anterior mantido; (5, 3) de novo → verde, sem a classe `reprovado`. Links `index.html`→`fibra.html`, `novo.html`→`fibra.html` e `fibra.html`→`index.html` apontam para arquivos existentes. Falta: README (usuário). |
| E10 | 2026-12-11 | `README.md`: seção "Calculadora de potência óptica" (o que calcula, como abrir, valores fixos e limite de −27 dBm) e `fibra.html`/`fibra.js` na lista de arquivos, com a nota de que o cálculo fica no `rede.js` (usuário). Links: em cópias das páginas numa pasta temporária, o navegador sem janela clicou em cada link; `index.html` → "Calculadora de potência óptica" abriu `fibra.html`, `novo.html` → idem e `fibra.html` → "Voltar ao laboratório de redes" abriu `index.html` (print de cada página aberta). Console das três páginas reais sem erros (`fibra.html` só com "fibra.js carregado"; `index.html` e `novo.html` sem mudança). Cálculo idêntico ao da `calculadora-potencia` (registro parcial acima) e 6/6 casos da página OK. | O usuário optou por não clicar nos links no próprio navegador; a navegação foi verificada pelo agente nas cópias. O esqueleto de `fibra.html`, o `fibra.js` inicial (só o `console.log`) e os links de `index.html`/`novo.html` foram escritos pelo agente a pedido do usuário; o restante do `fibra.js` foi escrito pelo usuário. |
