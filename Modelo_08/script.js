const tabuleiro = document.getElementById('tabuleiro');
const textoStatus = document.getElementById('texto-status');
const btnReiniciar = document.getElementById('btn-reiniciar');

const cartas = document.querySelectorAll('.carta');

let primeiraCartaClicada = null;
let segundaCartaClicada = null;
let bloqueiaTabuleiro = false;
let tentativas = 0;

function atualizarPlacar() {
    textoStatus.textContent = `Tentativas: ${tentativas}`;
}

function virarCarta(carta) {
    carta.classList.add('virada');
    carta.textContent = carta.dataset.emoji; 
}

function desvirarCartas() {
    bloqueiaTabuleiro = true; 
    
    setTimeout(() => {
        primeiraCartaClicada.classList.remove('virada');
        primeiraCartaClicada.textContent = '?';

        segundaCartaClicada.classList.remove('virada');
        segundaCartaClicada.textContent = '?';

        resetarJogada();
    }, 1000);
}

function fixarParEncontrado() {
    primeiraCartaClicada.classList.add('par-encontrado');
    segundaCartaClicada.classList.add('par-encontrado');

    resetarJogada();
}

function resetarJogada() {
    primeiraCartaClicada = null;
    segundaCartaClicada = null;
    bloqueiaTabuleiro = false;
}

function reiniciarJogo() {
    tentativas = 0;
    atualizarPlacar();
    resetarJogada();

    cartas.forEach(carta => {
        carta.classList.remove('virada', 'par-encontrado');
        carta.textContent = '?';
    });

    embaralhar();
}

function embaralhar() {
    cartas.forEach(carta => {
        let posicaoAleatoria = Math.floor(Math.random() * 8);
        carta.style.order = posicaoAleatoria;
    });
}

function gerenciarCliqueDaCarta() {
    if (bloqueiaTabuleiro) return;
    if (this === primeiraCartaClicada) return;
    if (this.classList.contains('par-encontrado')) return;

    virarCarta(this);

    if (!primeiraCartaClicada) {
        primeiraCartaClicada = this;
        return;
    }

    segundaCartaClicada = this;
    tentativas++;
    atualizarPlacar();

    const acertou = primeiraCartaClicada.dataset.emoji === segundaCartaClicada.dataset.emoji;

    if (acertou) {
        fixarParEncontrado();
    } else {
        desvirarCartas();
    }
}

cartas.forEach(carta => {
    carta.addEventListener('click', gerenciarCliqueDaCarta);
});

btnReiniciar.addEventListener('click', reiniciarJogo);

embaralhar();