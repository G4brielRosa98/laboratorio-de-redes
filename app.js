console.log("0 de carregamento");

function enderecarRede(quantidade, temRoteador) {
    let gateway = null;
    let primeiro = 1;

    if (temRoteador) {
        gateway = "192.168.10.1";
        primeiro = 2;
    }

    const computadores = [];
    for (let i = 0; i < quantidade; i++) {
        computadores.push({ nome: `PC${i + 1}`, ip: `192.168.10.${primeiro + i}` });
    }
    return { gateway, computadores };
}

const form = document.querySelector("#form-rede");
const resumo = document.querySelector("#resumo");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const ambiente = document.querySelector('input[name="ambiente"]:checked').value;
    const organizacao = document.querySelector('input[name="organizacao"]:checked').value;
    const comunicacao = document.querySelector('input[name="comunicacao"]:checked').value;
    const equipamento = document.querySelector('input[name="equipamento"]:checked').value;

    const nome = document.querySelector("#nome-rede").value.trim();
    const textoComputadores = document.querySelector("#computadores").value;
    const bloco = document.querySelector("#bloco").value.trim();
    const erros = [];

    if (nome === "") {
        erros.push("Digite o nome da rede.");
    }

    const computadores = Number(textoComputadores);

    if (textoComputadores === "") {
        erros.push("Digite a quantidade de computadores.");
    } else if (!Number.isInteger(computadores)) {
        erros.push("A quantidade precisa ser um número inteiro.");
    } else if (computadores < 1 || computadores > 128) {
        erros.push("A quantidade precisa ser de 1 a 128.");
    }

    if (erros.length > 0) {
        mostrarErros(erros);
        return;
    }

    limparErros();

    const cenario = {
        ambiente, organizacao, equipamento, comunicacao, bloco,
        redes: [{ nome, computadores }]
    };
    console.log(cenario);

    resumo.replaceChildren();
    const lista = document.createElement("ul");
    const itens = [
        "Ambiente: " + ambiente,
        "Organização: " + organizacao,
        "Comunicação: " + comunicacao,
        "Equipamento: " + equipamento,
        "Bloco: " + (bloco || "não informado"),
        "Rede: " + nome + " com " + computadores + " computadores"
    ];
    for (const texto of itens) {
        const item = document.createElement("li");
        item.textContent = texto;
        lista.append(item);
    }
    resumo.append(lista);

    // E4 (agente): regra provisória de roteador; a regra completa vem na E6
    const temRoteador = equipamento === "roteador" || ambiente === "internet";
    const enderecamento = enderecarRede(computadores, temRoteador);
    mostrarTabelaEnderecos(nome, enderecamento);
});

// ===== Tabela de endereços (agente, E4) =====
// Recebe o nome da rede e o objeto devolvido por enderecarRede

const areaTabela = document.querySelector("#tabela-enderecos");

function criarCelula(tag, texto) {
    const celula = document.createElement(tag);
    celula.textContent = texto;
    return celula;
}

function mostrarTabelaEnderecos(nomeRede, enderecamento) {
    const tabela = document.createElement("table");

    const cabecalho = document.createElement("tr");
    for (const titulo of ["Computador", "Rede", "IPv4", "Gateway"]) {
        cabecalho.append(criarCelula("th", titulo));
    }
    tabela.createTHead().append(cabecalho);

    const corpo = tabela.createTBody();
    for (const pc of enderecamento.computadores) {
        const linha = document.createElement("tr");
        linha.append(
            criarCelula("td", pc.nome),
            criarCelula("td", nomeRede),
            criarCelula("td", pc.ip),
            criarCelula("td", enderecamento.gateway ?? "—") // ?? usa "—" quando gateway é null
        );
        corpo.append(linha);
    }

    areaTabela.replaceChildren(tabela); // troca a tabela antiga pela nova
}

// ===== Mensagens de erro (agente, E3) =====
// Uso: mostrarErros(["Mensagem 1", "Mensagem 2"]) ou limparErros()

const areaMensagens = document.querySelector("#mensagens");

function mostrarErros(listaDeErros) {
    areaMensagens.replaceChildren(); // apaga as mensagens anteriores
    const lista = document.createElement("ul");
    for (const erro of listaDeErros) {
        const item = document.createElement("li");
        item.textContent = erro; // textContent: o texto entra como texto, nunca como HTML
        lista.append(item);
    }
    areaMensagens.append(lista);
    areaMensagens.hidden = false;
}

function limparErros() {
    areaMensagens.replaceChildren();
    areaMensagens.hidden = true;
}
