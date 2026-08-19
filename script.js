// ======================
// Variáveis
// ======================

const cores = [
    "verde",
    "vermelho",
    "amarelo",
    "azul"
];

let sequencia = [];
let jogador = [];

let rodada = 0;
let bloqueado = true;


// ======================
// Sistema de som
// ======================

const audioContext = new AudioContext();

function tocarSom(cor) {

    const frequencias = {

        verde: 329,

        vermelho: 261,

        amarelo: 220,

        azul: 392

    };

    const oscillator = audioContext.createOscillator();

    const volume = audioContext.createGain();


    oscillator.frequency.value = frequencias[cor];

    oscillator.type = "sine";


    volume.gain.setValueAtTime(
        0.2,
        audioContext.currentTime
    );


    oscillator.connect(volume);

    volume.connect(audioContext.destination);


    oscillator.start();


    oscillator.stop(
        audioContext.currentTime + 0.3
    );

}


// ======================
// Botão iniciar
// ======================

document
    .getElementById("btnInicio")
    .addEventListener("click", iniciarJogo);


// ======================
// Clique nas cores
// ======================

cores.forEach(cor => {

    document
        .getElementById(cor)
        .addEventListener("click", () => clicou(cor));

});


// ======================
// Iniciar jogo
// ======================

function iniciarJogo() {

    // Ativa o áudio caso o navegador
    // tenha bloqueado inicialmente

    audioContext.resume();


    sequencia = [];

    jogador = [];

    rodada = 0;

    bloqueado = true;


    novaRodada();

}


// ======================
// Nova rodada
// ======================

function novaRodada() {

    jogador = [];

    rodada++;


    document
        .getElementById("rodada")
        .textContent = rodada;


    const sorteio =
        Math.floor(Math.random() * cores.length);


    sequencia.push(cores[sorteio]);


    mostrarSequencia();

}


// ======================
// Mostrar sequência
// ======================

function mostrarSequencia() {

    bloqueado = true;

    let tempo = 0;


    sequencia.forEach(cor => {

        setTimeout(() => {

            acender(cor);

        }, tempo);


        tempo += 800;

    });


    setTimeout(() => {

        bloqueado = false;

    }, tempo);

}


// ======================
// Acender cor
// ======================

function acender(cor) {

    const botao =
        document.getElementById(cor);


    // Acende o botão

    botao.classList.add("ativo");


    // Toca o som da cor

    tocarSom(cor);


    // Apaga depois de 400ms

    setTimeout(() => {

        botao.classList.remove("ativo");

    }, 400);

}


// ======================
// Jogador clicou
// ======================

function clicou(cor) {

    if (bloqueado) {

        return;

    }


    jogador.push(cor);


    acender(cor);


    verificar();

}


// ======================
// Verificar jogada
// ======================

function verificar() {

    const indice =
        jogador.length - 1;


    // Se errou

    if (
        jogador[indice] !==
        sequencia[indice]
    ) {

        bloqueado = true;


        setTimeout(() => {

            alert("Você perdeu!");

        }, 300);


        return;

    }


    // Se acertou toda a sequência

    if (
        jogador.length ===
        sequencia.length
    ) {

        bloqueado = true;


        setTimeout(() => {

            novaRodada();

        }, 1000);

    }

}