console.log("0 de carregamento");

const form = document.querySelector("#form-rede");
const resumo = document.querySelector("#resumo");
let redes = [{ nome: "Desenvolvimento", computadores: "8" }];
const listaRedes = document.querySelector("#lista-redes");
const botaoAdicionar = document.querySelector("#adicionar-rede");
const grupoComunicacao = document.querySelector("#grupo-comunicacao");

function organizacaoEscolhida() {
    return document.querySelector('input[name="organizacao"]:checked').value;
}

function lerRedesDaTela() {
    redes = redes.map(function (rede, i) {
        return {
            nome: document.querySelector(`#nome-rede-${i}`).value,
            computadores: document.querySelector(`#computadores-${i}`).value
        };
    });
}

function desenharRedes() {
    listaRedes.replaceChildren();
    const separadas = organizacaoEscolhida() === "separadas";

    redes.forEach(function (rede, i) {
        const grupo = document.createElement("fieldset");

        const titulo = document.createElement("legend");
        titulo.textContent = `Rede ${i + 1}`;

        const rotuloNome = document.createElement("label");
        rotuloNome.htmlFor = `nome-rede-${i}`;
        rotuloNome.textContent = "Nome da rede";
        const campoNome = document.createElement("input");
        campoNome.type = "text";
        campoNome.id = `nome-rede-${i}`;
        campoNome.value = rede.nome;

        const rotuloPcs = document.createElement("label");
        rotuloPcs.htmlFor = `computadores-${i}`;
        rotuloPcs.textContent = "Computadores";
        const campoPcs = document.createElement("input");
        campoPcs.type = "number";
        campoPcs.id = `computadores-${i}`;
        campoPcs.min = "1";
        campoPcs.max = "128";
        campoPcs.value = rede.computadores;

        grupo.append(titulo, rotuloNome, campoNome, rotuloPcs, campoPcs);

        if (separadas && redes.length > 2) {
            const remover = document.createElement("button");
            remover.type = "button";
            remover.textContent = "Remover";
            remover.addEventListener("click", function () {
                lerRedesDaTela();
                redes.splice(i, 1);
                desenharRedes();
            });
            grupo.append(remover);
        }

        listaRedes.append(grupo);
    });

    botaoAdicionar.hidden = !separadas || redes.length >= 4;
    grupoComunicacao.hidden = !separadas;
}

botaoAdicionar.addEventListener("click", function () {
    lerRedesDaTela();
    if (redes.length < 4) {
        redes.push({ nome: "", computadores: "" });
    }
    desenharRedes();
});

document.querySelectorAll('input[name="organizacao"]').forEach(function (opcao) {
    opcao.addEventListener("change", function () {
        lerRedesDaTela();
        if (organizacaoEscolhida() === "unica") {
            redes = redes.slice(0, 1);
        } else {
            while (redes.length < 2) {
                redes.push({ nome: "", computadores: "" });
            }
        }
        desenharRedes();
    });
});

desenharRedes();

document.querySelector("#carregar-exemplo").addEventListener("click", function () {
    document.querySelector("#ambiente-internet").checked = true;
    document.querySelector("#organizacao-separadas").checked = true;
    document.querySelector("#comunicacao-isoladas").checked = true;
    document.querySelector("#equipamento-switch").checked = true;

    redes = [
        { nome: "Desenvolvimento", computadores: "8" },
        { nome: "Visitantes", computadores: "4" }
    ];
    desenharRedes();

    document.querySelector("#bloco").value = "192.168.10.0/24";
    limparErros();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const ambiente = document.querySelector('input[name="ambiente"]:checked').value;
    const organizacao = document.querySelector('input[name="organizacao"]:checked').value;
    const comunicacao = document.querySelector('input[name="comunicacao"]:checked').value;
    const equipamento = document.querySelector('input[name="equipamento"]:checked').value;
    const bloco = document.querySelector("#bloco").value.trim() || "192.168.10.0/24";

    lerRedesDaTela();

    const erros = [];
    const vistos = new Set();

    redes.forEach(function (rede, i) {
        const rotulo = `Rede ${i + 1}`;
        const nome = rede.nome.trim();
        const texto = String(rede.computadores).trim();
        const numero = Number(texto);

        if (nome === "") {
            erros.push(`${rotulo}: digite o nome da rede.`);
        } else {
            const chave = nome.toLowerCase();
            if (vistos.has(chave)) {
                erros.push(`${rotulo}: o nome "${nome}" já foi usado.`);
            }
            vistos.add(chave);
        }

        if (texto === "") {
            erros.push(`${rotulo}: digite a quantidade de computadores.`);
        } else if (!Number.isInteger(numero)) {
            erros.push(`${rotulo}: a quantidade precisa ser um número inteiro.`);
        } else if (numero < 1 || numero > 128) {
            erros.push(`${rotulo}: a quantidade precisa ser de 1 a 128.`);
        }
    });

    if (erros.length > 0) {
        mostrarErros(erros);
        return;
    }

    const cenario = {
        ambiente, organizacao, equipamento, comunicacao, bloco,
        redes: redes.map(function (rede) {
            return { nome: rede.nome.trim(), computadores: Number(rede.computadores) };
        })
    };
    const temRoteador = precisaDeRoteador(cenario);
    const resultado = alocarSubRedes(bloco, cenario.redes, temRoteador);

    if (!resultado.ok) {
        mostrarErros([resultado.erro]);
        return;
    }

    limparErros();

    resumo.replaceChildren();
    const lista = document.createElement("ul");
    const itens = [
        "Ambiente: " + ambiente,
        "Organização: " + organizacao,
        "Comunicação: " + comunicacao,
        "Equipamento: " + equipamento,
        "Roteador: " + (temRoteador ? "sim" : "não"),
        "Bloco: " + bloco
    ];

    if (cenario.redes.length === 1) {
        itens.splice(2, 1);
    }

    for (const rede of cenario.redes) {
        itens.push("Rede " + rede.nome + ": " + rede.computadores + " computadores");
    }
    for (const texto of itens) {
        const item = document.createElement("li");
        item.textContent = texto;
        lista.append(item);
    }
    resumo.append(lista);

    mostrarSubRedes(resultado.subRedes);
    desenharTopologia(cenario, resultado.subRedes, temRoteador);
    prepararSimulacao(cenario, resultado.subRedes); // E8 (agente)
});

// ===== Área de endereços e células de tabela (agente, E4) =====

const areaTabela = document.querySelector("#tabela-enderecos");

function criarCelula(tag, texto) {
    const celula = document.createElement(tag);
    celula.textContent = texto;
    return celula;
}

// ===== Resultado de várias redes (agente, E6) =====
// Recebe o array subRedes devolvido por alocarSubRedes (quando ok é true)
// e substitui o conteúdo de #tabela-enderecos por:
//   1. uma tabela de detalhes por rede (endereço, máscara, gateway, broadcast)
//   2. uma tabela com um IP por computador

function criarTabela(titulos, linhas) {
    const tabela = document.createElement("table");

    const cabecalho = document.createElement("tr");
    for (const titulo of titulos) {
        cabecalho.append(criarCelula("th", titulo));
    }
    tabela.createTHead().append(cabecalho);

    const corpo = tabela.createTBody();
    for (const valores of linhas) {
        const linha = document.createElement("tr");
        for (const valor of valores) {
            linha.append(criarCelula("td", valor));
        }
        corpo.append(linha);
    }
    return tabela;
}

function criarTitulo(texto) {
    const titulo = document.createElement("h4");
    titulo.textContent = texto;
    return titulo;
}

function mostrarSubRedes(subRedes) {
    const linhasDetalhes = subRedes.map(function (sub) {
        return [
            sub.nome,
            `${sub.endereco}/${sub.prefixo}`,
            sub.mascara,
            sub.gateway ?? "—",
            sub.broadcast
        ];
    });

    const linhasComputadores = [];
    for (const sub of subRedes) {
        sub.ips.forEach(function (ip, i) {
            linhasComputadores.push([`PC${i + 1}`, sub.nome, `${ip}/${sub.prefixo}`, sub.gateway ?? "—"]);
        });
    }

    areaTabela.replaceChildren(
        criarTitulo("Redes"),
        criarTabela(["Rede", "Endereço", "Máscara", "Gateway", "Broadcast"], linhasDetalhes),
        criarTitulo("Computadores"),
        criarTabela(["Computador", "Rede", "IPv4", "Gateway"], linhasComputadores)
    );
}

function criarNo(classe, titulo, detalhes) {
    const no = document.createElement("div");
    no.classList.add("no", classe);
    no.textContent = titulo;
    for (const texto of detalhes) {
        const detalhe = document.createElement("span");
        detalhe.classList.add("detalhe");
        detalhe.textContent = texto;
        no.append(detalhe);
    }
    return no;
}

function criarLinha(classe) {
    const linha = document.createElement("div");
    linha.classList.add(classe);
    return linha;
}

function desenharTopologia(cenario, subRedes, temRoteador) {
    const topologia = document.createElement("div");
    topologia.classList.add("topologia");

    if (cenario.ambiente === "internet") {
        topologia.append(criarNo("no-internet", "Internet", []), criarLinha("linha-v"));
    }

    if (temRoteador) {
        const interfaces = subRedes.map(function (sub) {
            return sub.nome + ": " + sub.gateway;
        });
        const roteador = criarNo("no-roteador", "Roteador", interfaces);
        if (cenario.comunicacao === "isoladas" && subRedes.length > 1) {
            const aviso = document.createElement("span");
            aviso.classList.add("aviso");
            aviso.textContent = "firewall: redes isoladas";
            roteador.append(aviso);
        }
        topologia.append(roteador, criarLinha("linha-v"));
    }

    const segmentos = document.createElement("ul");
    segmentos.classList.add("segmentos");
    if (!temRoteador) {
        segmentos.classList.add("isolados");
    }

    for (const sub of subRedes) {
        const segmento = document.createElement("li");
        segmento.classList.add("segmento");

        const endereco = sub.endereco + "/" + sub.prefixo;
        let equipamento;
        if (cenario.equipamento === "hub") {
            equipamento = criarNo("no-hub", "Hub", [sub.nome, endereco]);
        } else if (cenario.equipamento === "roteador") {
            equipamento = criarNo("no-lan", "Portas LAN", ["switch integrado", sub.nome, endereco]);
        } else {
            equipamento = criarNo("no-switch", "Switch", [sub.nome, endereco]);
        }

        const pcs = document.createElement("ul");
        pcs.classList.add("pcs");
        sub.ips.slice(0, 2).forEach(function (ip, i) {
            const item = document.createElement("li");
            item.append(criarNo("no-pc", "PC" + (i + 1), [ip]));
            pcs.append(item);
        });
        const sobram = sub.ips.length - 2;
        if (sobram > 0) {
            const item = document.createElement("li");
            item.append(criarNo("no-mais", "+" + sobram + (sobram === 1 ? " PC" : " PCs"), []));
            pcs.append(item);
        }

        segmento.append(equipamento, criarLinha("linha-h"), pcs);
        segmentos.append(segmento);
    }

    topologia.append(segmentos);
    document.querySelector("#diagrama").replaceChildren(topologia);
}

// ===== Teste de conexão (agente, E8) =====
// Preenche os seletores com os PCs do último cenário válido e chama simularConexao (rede.js).

const seletorOrigem = document.querySelector("#origem");
const seletorDestino = document.querySelector("#destino");
const resultadoConexao = document.querySelector("#resultado-conexao");

let cenarioDaSimulacao = null;
let pcsDaSimulacao = [];   // posição no array = value da <option>

function criarOpcao(valor, texto) {
    const opcao = document.createElement("option");
    opcao.value = valor;
    opcao.textContent = texto;
    return opcao;
}

function preencherSeletor(seletor, incluirInternet) {
    seletor.replaceChildren();
    for (const nomeRede of new Set(pcsDaSimulacao.map(pc => pc.rede))) {
        const grupo = document.createElement("optgroup"); // agrupa as opções por rede
        grupo.label = nomeRede;
        pcsDaSimulacao.forEach(function (pc, i) {
            if (pc.rede === nomeRede) {
                grupo.append(criarOpcao(String(i), `${pc.nome} (${pc.ip})`));
            }
        });
        seletor.append(grupo);
    }
    if (incluirInternet) {
        seletor.append(criarOpcao("internet", "Internet"));
    }
}

function prepararSimulacao(cenario, subRedes) {
    cenarioDaSimulacao = cenario;
    pcsDaSimulacao = [];
    for (const sub of subRedes) {
        sub.ips.forEach(function (ip, i) {
            pcsDaSimulacao.push({ nome: `PC${i + 1}`, rede: sub.nome, ip });
        });
    }

    preencherSeletor(seletorOrigem, false);
    preencherSeletor(seletorDestino, true);
    if (pcsDaSimulacao.length > 1) {
        seletorDestino.value = "1"; // sugere um destino diferente da origem
    }

    resultadoConexao.replaceChildren(); // o resultado antigo era de outro cenário
    document.querySelector("#conexao-vazia").hidden = true;
    document.querySelector("#controles-conexao").hidden = false;
}

function mostrarResultadoConexao(resultado) {
    const caixa = document.createElement("div");
    caixa.classList.add("resultado-conexao", resultado.permitido ? "permitido" : "bloqueado");

    const titulo = document.createElement("strong");
    titulo.textContent = resultado.permitido ? "✔ Conexão permitida" : "✖ Conexão bloqueada";

    const motivo = document.createElement("p");
    motivo.textContent = resultado.motivo;

    const caminho = document.createElement("ol");
    caminho.classList.add("caminho");
    for (const etapa of resultado.caminho) {
        const item = document.createElement("li");
        item.textContent = etapa;
        caminho.append(item);
    }

    caixa.append(titulo, motivo, caminho);
    resultadoConexao.replaceChildren(caixa);
}

document.querySelector("#simular").addEventListener("click", function () {
    const origem = pcsDaSimulacao[Number(seletorOrigem.value)];
    const destino = seletorDestino.value === "internet"
        ? { internet: true }
        : pcsDaSimulacao[Number(seletorDestino.value)];
    mostrarResultadoConexao(simularConexao(origem, destino, cenarioDaSimulacao));
});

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
