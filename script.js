
// elementos Dom



/*----------------------------------------------------------------*/
// funcao adicionarNotas
/*---------------------------------------------------------*/

// ELEMENTOS DOM
const caixaButtonsTema = document.querySelectorAll("#temas button");
const cabecalho = document.getElementById("cabecalho");
const conteudoPrincipal = document.getElementById("conteudoPrincipal");
const botaoAdicionarNotas = document.getElementById("botaoAdicionarNotas");
const caixaNotas = document.getElementById("caixaNotas");
const botaoCalcularMedia = document.getElementById("botaoCalcularMedia");


const textErro = document.querySelector(".textErro")





// =====================
// TROCAR TEMA
// =====================
function trocarTema() {
    const cores = {
        escuro: { bg: "#1C1C1C", color: "#fff" },
        cinza: { bg: "#9C9C9C", color: "#fff" },
        claro: { bg: "#fff", color: "#000" },
        azul: { bg: "#7EC0EE", color: "#fff" }
    };

    caixaButtonsTema.forEach(button => {
        button.addEventListener("click", () => {
            const cor = button.getAttribute("data-cor");
            if (cores[cor]) {
                cabecalho.style.backgroundColor = cores[cor].bg;
                cabecalho.style.color = cores[cor].color;
                conteudoPrincipal.style.backgroundColor = cores[cor].bg;
            }
        });
    });
}


trocarTema()


function adicionarNotas() {

    let numeroNotas = 0





    botaoAdicionarNotas.addEventListener("click", function () {

        numeroNotas++

        // adicionando numeração de notas

        // criar divs para as notas

        const divNotas = document.createElement("div")

        // input para nota
        const inputNotas = document.createElement("input")
        inputNotas.placeholder = `Nota ${numeroNotas}`

        // adicionando classes
        inputNotas.classList.add("form-control", "w-100", "mt-3", "nota")

        // força o tipo
        inputNotas.type = "number"


        divNotas.appendChild(inputNotas)

        caixaNotas.appendChild(divNotas)









    })






}

adicionarNotas()


//-----------------------------------------------------
// funcao calcular média
//----------------------------------------------------







function calcularMédia(notaMinimaValor = 0) {


    // limpar erro 

    textErro.textContent = ""


    const inputsNotas = document.querySelectorAll(".nota")

    if (inputsNotas.length === 0) {

        textErro.textContent = "Adicione pelo menos uma nota"

        return

    }

    let soma = 0
    let count = 0

    // pegar cada valor
    inputsNotas.forEach(function (nota) {



        const notaValor = parseFloat(nota.value)


        if (!isNaN(notaValor)) {

            soma += notaValor
            count++


        }








    })


    if (count == 0) {
        textErro.textContent = "Adicione valores válidos"

        return
    }





    const media = (soma / count)
    const mediaFormatada = media.toFixed(2)


    const progressBar = document.querySelector(".progress-bar");
    let notaMaxima = 10

    // Supondo que media e notaMinimaValor já existam
    let percentual = (media / notaMaxima) * 100; // notaMaxima = 10, por exemplo

    // Garante que não fique menor que 10% se abaixo da nota mínima
    if (media < notaMinimaValor) {
        percentual = 10;
        progressBar.classList.remove("bg-success")
        progressBar.classList.add("bg-danger")
    } else {
        progressBar.classList.remove("bg-danger")
        progressBar.classList.add("bg-success")

    }

    // Atualiza a barra
    progressBar.style.width = `${percentual}%`;
    progressBar.setAttribute("aria-valuenow", media);








    // mostrar média
    const mediaFinal = document.getElementById("mediaFinal")
    mediaFinal.textContent = mediaFormatada





    salvarTentativa(media, notaMinimaValor)

    exibirTentativas()





}

// evento

botaoCalcularMedia.addEventListener("click", function () {


    const notaMinima = document.getElementById("notaMinima")

    const notaMinimaValor = parseFloat(notaMinima.value)

    calcularMédia(notaMinimaValor)
})


function salvarTentativa(media, notaMinima) {
    const tentativas = JSON.parse(localStorage.getItem("tentativas")) || [];

    tentativas.push({
        media: media.toFixed(2),
        notaMinima,
        data: new Date().toLocaleString()
    });

    localStorage.setItem("tentativas", JSON.stringify(tentativas));
}

document.addEventListener("DOMContentLoaded", exibirTentativas);



// dom




const dadosTentativa = document.getElementById("dadosTentativa")
const dadosNota = document.getElementById("dadosNota")
const dadosnotaMinima = document.getElementById("dadosNotaMinima")


function exibirTentativas() {
    const tentativas = JSON.parse(localStorage.getItem("tentativas")) || [];

    dadosTentativa.innerHTML = "";
    dadosNota.innerHTML = "";
    dadosnotaMinima.innerHTML = "";

    tentativas.forEach((t, index) => {
        const tentativaValor = document.createElement("div");
        const notasValor = document.createElement("div");
        const notaMinimaValor = document.createElement("div");

        tentativaValor.textContent = `Tentativa ${index + 1}`;
        notasValor.textContent = t.media;
        notaMinimaValor.textContent = t.notaMinima;

        dadosTentativa.appendChild(tentativaValor);
        dadosNota.appendChild(notasValor);
        dadosnotaMinima.appendChild(notaMinimaValor);
    });
}
