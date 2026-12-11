console.log("fibra.js carregado");

const formFibra = document.querySelector("#form-fibra");
const mensagensFibra = document.querySelector("#mensagens-fibra");
const fibraVazio = document.querySelector("#fibra-vazio");
const areaResultado = document.querySelector("#area-resultado-fibra");
const veredito = document.querySelector("#veredito");

function formatar(numero) {
    return numero.toFixed(2).replace(".", ",");
}

function mostrarErrosFibra(listaDeErros) {
    mensagensFibra.replaceChildren();
    const lista = document.createElement("ul");
    for (const erro of listaDeErros) {
        const item = document.createElement("li");
        item.textContent = erro;
        lista.append(item);
    }
    mensagensFibra.append(lista);
    mensagensFibra.hidden = false;
}

function lerNumero(id, nome, erros) {
    const texto = document.querySelector(id).value.trim();
    if (texto === "") {
        erros.push("Digite " + nome + ".");
        return null;
    }
    const numero = Number(texto);
    if (!Number.isFinite(numero)) {
        erros.push("O valor de " + nome + " precisa ser um número.");
        return null;
    }
    return numero;
}

formFibra.addEventListener("submit", function (event) {
    event.preventDefault();

    const erros = [];
    const potenciaOlt = lerNumero("#potencia-olt", "a potência da OLT", erros);
    const distancia = lerNumero("#distancia", "a distância da fibra", erros);

    if (distancia !== null && distancia < 0) {
        erros.push("A distância não pode ser negativa.");
    }

    if (erros.length > 0) {
        mostrarErrosFibra(erros);
        return;
    }

    mensagensFibra.replaceChildren();
    mensagensFibra.hidden = true;

    const r = calcularPotenciaOptica(potenciaOlt, distancia);

    document.querySelector("#valor-fibra").textContent = formatar(r.perdaFibra) + " dB";
    document.querySelector("#valor-emendas").textContent = formatar(r.perdaEmendas) + " dB";
    document.querySelector("#valor-conectores").textContent = formatar(r.perdaConectores) + " dB";
    document.querySelector("#valor-splitter").textContent = formatar(r.perdaSplitter) + " dB";
    document.querySelector("#valor-total").textContent = formatar(r.perdaTotal) + " dB";
    document.querySelector("#valor-onu").textContent = formatar(r.potenciaOnu) + " dBm";

    veredito.classList.remove("ok", "reprovado");
    if (r.enlaceOk) {
        veredito.textContent = "Enlace OK";
        veredito.classList.add("ok");
    } else {
        veredito.textContent = "Enlace reprovado";
        veredito.classList.add("reprovado");
    }

    fibraVazio.hidden = true;
    areaResultado.hidden = false;
});
