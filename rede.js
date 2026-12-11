// rede.js — cálculos de endereçamento IPv4.
// Este arquivo NÃO mexe na página (sem document). Assim dá para testar no Console e no Node.

// ===== Conversão e validação de IPv4 (agente, E5) =====

// "192.168.10.0" -> 3232238080   |   texto inválido -> null
// Cada octeto vale uma "casa" de base 256, como as casas decimais valem 10.
function ipParaNumero(texto) {
    const partes = texto.split(".");
    if (partes.length !== 4) {
        return null;
    }

    let numero = 0;
    for (const parte of partes) {
        if (!/^\d{1,3}$/.test(parte)) { // só dígitos, de 1 a 3
            return null;
        }
        const octeto = Number(parte);
        if (octeto > 255) {
            return null;
        }
        numero = numero * 256 + octeto;
    }
    return numero;
}

// 3232238080 -> "192.168.10.0"
function numeroParaIp(numero) {
    const octetos = [];
    for (let i = 0; i < 4; i++) {
        octetos.unshift(numero % 256);     // pega o último octeto e põe no começo
        numero = Math.floor(numero / 256); // "anda" uma casa para a esquerda
    }
    return octetos.join(".");
}

// Faixas privadas de IPv4 (RFC 1918)
const FAIXAS_PRIVADAS = [
    { inicio: ipParaNumero("10.0.0.0"), tamanho: 2 ** 24 }, // 10.0.0.0/8
    { inicio: ipParaNumero("172.16.0.0"), tamanho: 2 ** 20 }, // 172.16.0.0/12
    { inicio: ipParaNumero("192.168.0.0"), tamanho: 2 ** 16 }, // 192.168.0.0/16
];

function blocoEhPrivado(inicio, tamanho) {
    const fim = inicio + tamanho - 1;
    return FAIXAS_PRIVADAS.some(function (faixa) {
        const fimFaixa = faixa.inicio + faixa.tamanho - 1;
        return inicio >= faixa.inicio && fim <= fimFaixa;
    });
}

// "192.168.10.0/24" -> { ok: true, inicio: 3232238080, prefixo: 24, tamanho: 256 }
// texto inválido    -> { ok: false, erro: "mensagem para o usuário" }
function validarCidr(texto) {
    const partes = texto.trim().split("/");
    if (partes.length !== 2) {
        return { ok: false, erro: "Use o formato endereço/prefixo, por exemplo 192.168.10.0/24." };
    }

    const inicio = ipParaNumero(partes[0]);
    if (inicio === null) {
        return { ok: false, erro: "O endereço precisa ter 4 números de 0 a 255 separados por ponto." };
    }

    if (!/^\d{1,2}$/.test(partes[1])) {
        return { ok: false, erro: "O prefixo precisa ser um número, por exemplo /24." };
    }
    const prefixo = Number(partes[1]);
    if (prefixo < 8 || prefixo > 30) {
        return { ok: false, erro: "O prefixo precisa estar entre /8 e /30." };
    }

    const tamanho = 2 ** (32 - prefixo); // quantidade de endereços do bloco
    if (inicio % tamanho !== 0) {
        return { ok: false, erro: `${partes[0]} não é o endereço de rede de um bloco /${prefixo}.` };
    }

    if (!blocoEhPrivado(inicio, tamanho)) {
        return { ok: false, erro: "Use um bloco privado: dentro de 10.0.0.0/8, 172.16.0.0/12 ou 192.168.0.0/16." };
    }

    return { ok: true, inicio, prefixo, tamanho };
}

// ===== Seu cálculo de sub-redes (usuário, E5) entra abaixo =====

function calcularTamanhoSubRede(computadores, temRoteador) {
    let necessarios = computadores + 2;
    if (temRoteador) {
        necessarios = necessarios + 1;
    }

    let tamanho = 4;
    let bitsLivres = 2;
    while (tamanho < necessarios) {
        tamanho = tamanho * 2;
        bitsLivres = bitsLivres + 1;
    }

    return { tamanho, prefixo: 32 - bitsLivres };
}




function detalharSubRede(inicio, computadores, temRoteador) {
    const { tamanho, prefixo } = calcularTamanhoSubRede(computadores, temRoteador);

    const mascara = 2 ** 32 - tamanho;
    const broadcast = inicio + tamanho - 1;

    let gateway = null;
    let primeiroPc = inicio + 1;
    if (temRoteador) {
        gateway = inicio + 1;
        primeiroPc = inicio + 2;
    }

    const ips = [];
    for (let i = 0; i < computadores; i++) {
        ips.push(numeroParaIp(primeiroPc + i));
    }

    return {
        endereco: numeroParaIp(inicio),
        prefixo,
        mascara: numeroParaIp(mascara),
        gateway: gateway === null ? null : numeroParaIp(gateway),
        broadcast: numeroParaIp(broadcast),
        ips
    };
}

// Permite usar estas funções no Node (testes). No navegador, esta linha é ignorada.
// Mantenha este bloco sempre no FIM do arquivo.

function alocarSubRedes(blocoTexto, redes, temRoteador) {
    const bloco = validarCidr(blocoTexto);
    if (!bloco.ok) {
        return bloco;
    }

    const comPosicao = redes.map(function (rede, indice) {
        const { tamanho } = calcularTamanhoSubRede(rede.computadores, temRoteador);
        return { nome: rede.nome, computadores: rede.computadores, tamanho, posicao: indice };
    });
    comPosicao.sort(function (a, b) { return b.tamanho - a.tamanho; });

    let proximo = bloco.inicio;
    const fimDoBloco = bloco.inicio + bloco.tamanho;
    const subRedes = [];

    for (const rede of comPosicao) {
        if (proximo + rede.tamanho > fimDoBloco) {
            return { ok: false, erro: "O bloco " + blocoTexto + " é pequeno para todas as redes." };
        }
        const detalhes = detalharSubRede(proximo, rede.computadores, temRoteador);
        subRedes[rede.posicao] = { nome: rede.nome, ...detalhes };
        proximo = proximo + rede.tamanho;
    }

    return { ok: true, subRedes };
}

// ===== Presença do roteador (agente, E6) =====
// Há roteador quando: ele é o equipamento escolhido, OU há acesso à internet,
// OU existem duas ou mais redes que precisam se comunicar.
// cenario: { ambiente, equipamento, comunicacao, redes: [...] }
function precisaDeRoteador(cenario) {
    const escolhido = cenario.equipamento === "roteador";
    const temInternet = cenario.ambiente === "internet";
    const redesConversam = cenario.redes.length >= 2 && cenario.comunicacao === "permitir";
    return escolhido || temInternet || redesConversam;
}

function nomeDoEquipamento(cenario, nomeDaRede) {
    if (cenario.equipamento === "hub") {
        return "Hub (" + nomeDaRede + ")";
    }
    if (cenario.equipamento === "roteador") {
        return "Portas LAN do roteador (" + nomeDaRede + ")";
    }
    return "Switch (" + nomeDaRede + ")";
}

function simularConexao(origem, destino, cenario) {
    const pcOrigem = origem.nome + " (" + origem.ip + ")";
    const local = nomeDoEquipamento(cenario, origem.rede);
    const temRoteador = precisaDeRoteador(cenario);

    // 1. mesmo PC
    if (!destino.internet && destino.ip === origem.ip) {
        return { permitido: true, motivo: "Mesmo PC: a comunicação é local, no próprio dispositivo.", caminho: [pcOrigem] };
    }

    // 2. internet, mas só intranet
    if (destino.internet && cenario.ambiente !== "internet") {
        return { permitido: false, motivo: "Só intranet: não há saída para a internet.", caminho: [pcOrigem, local] };
    }

    // 3. internet liberada
    if (destino.internet) {
        return { permitido: true, motivo: "O roteador encaminha o tráfego para a internet.", caminho: [pcOrigem, local, "Roteador", "Internet"] };
    }

    const pcDestino = destino.nome + " (" + destino.ip + ")";

    // 4. mesma rede
    if (destino.rede === origem.rede) {
        let motivo = "Mesma rede: o switch entrega o quadro direto ao destino.";
        if (cenario.equipamento === "hub") {
            motivo = "Mesma rede: o hub repete o sinal para todas as portas, e o destino recebe.";
        }
        return { permitido: true, motivo, caminho: [pcOrigem, local, pcDestino] };
    }

    // 5. redes diferentes sem roteador
    if (!temRoteador) {
        return { permitido: false, motivo: "Redes diferentes sem roteador: os segmentos estão fisicamente separados.", caminho: [pcOrigem, local] };
    }

    // 6. firewall
    if (cenario.comunicacao === "isoladas") {
        return { permitido: false, motivo: "Bloqueado pelo firewall do roteador: as redes estão isoladas.", caminho: [pcOrigem, local, "Roteador"] };
    }

    // 7. roteador liga as redes
    return { permitido: true, motivo: "O roteador encaminha o tráfego entre as redes.", caminho: [pcOrigem, local, "Roteador", nomeDoEquipamento(cenario, destino.rede), pcDestino] };
}

const PERDA_POR_KM = 0.35;
const QUANTIDADE_EMENDAS = 4;
const PERDA_POR_EMENDA = 0.1;
const QUANTIDADE_CONECTORES = 2;
const PERDA_POR_CONECTOR = 0.5;
const PERDA_SPLITTER = 10.5;
const LIMITE_ONU = -27;

function calcularPotenciaOptica(potenciaOlt, distanciaKm) {
    const perdaFibra = distanciaKm * PERDA_POR_KM;
    const perdaEmendas = QUANTIDADE_EMENDAS * PERDA_POR_EMENDA;
    const perdaConectores = QUANTIDADE_CONECTORES * PERDA_POR_CONECTOR;
    const perdaSplitter = PERDA_SPLITTER;
    const perdaTotal = perdaFibra + perdaEmendas + perdaConectores + perdaSplitter;
    const potenciaOnu = potenciaOlt - perdaTotal;
    const enlaceOk = potenciaOnu > LIMITE_ONU;

    return { perdaFibra, perdaEmendas, perdaConectores, perdaSplitter, perdaTotal, potenciaOnu, enlaceOk };
}

// Exporta para testes no Node; mantenha no fim do arquivo

if (typeof module !== "undefined") {
    module.exports = { ipParaNumero, numeroParaIp, validarCidr, calcularTamanhoSubRede, detalharSubRede, alocarSubRedes, precisaDeRoteador, simularConexao, calcularPotenciaOptica };
}
