// ============================
// BOTÃO ENTRAR (TELA INICIAL)
// ============================

const entrarBtn = document.getElementById("entrar");

if (entrarBtn) {
    entrarBtn.addEventListener("click", () => {
        document.getElementById("musica").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// ============================
// MÚSICA
// ============================

const audio = document.getElementById("audio");
const playBtn = document.getElementById("playMusic");
const vinyl = document.getElementById("vinyl");

let tocando = false;

playBtn.addEventListener("click", () => {

    if (!tocando) {

        audio.play();

        playBtn.innerText = "Pausar Música";

        vinyl.classList.add("spinning");

        tocando = true;

    } else {

        audio.pause();

        playBtn.innerText = "Tocar Música";

        vinyl.classList.remove("spinning");

        tocando = false;
    }
});


// ============================
// CONTADOR DE NAMORO
// ============================

const dataInicio = new Date("2025-02-09T00:00:00");

function atualizarContador() {
    const agora = new Date();
    const diferenca = agora - dataInicio;

    const segundos = Math.floor(diferenca / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);

    const anos = Math.floor(dias / 365);
    const meses = Math.floor((dias % 365) / 30);
    const diasRestantes = dias % 30;
    const horasRestantes = horas % 24;
    const minutosRestantes = minutos % 60;

    if (document.getElementById("anos"))
        document.getElementById("anos").innerText = anos;

    if (document.getElementById("meses"))
        document.getElementById("meses").innerText = meses;

    if (document.getElementById("dias"))
        document.getElementById("dias").innerText = diasRestantes;

    if (document.getElementById("horas"))
        document.getElementById("horas").innerText = horasRestantes;

    if (document.getElementById("minutos"))
        document.getElementById("minutos").innerText = minutosRestantes;
}

setInterval(atualizarContador, 1000);
atualizarContador();


// ============================
// CORAÇÕES (GLOBAL - SEM BUG)
// ============================

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const emojis = ["❤️", "🎸", "💘", "💞"];
    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
    heart.style.fontSize = (Math.random() * 10 + 14) + "px";

    document.getElementById("heart-container")?.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 250);


// ============================
// BOTÃO RECOMEÇAR
// ============================

const reiniciarBtn = document.getElementById("reiniciar");

if (reiniciarBtn) {
    reiniciarBtn.addEventListener("click", () => {
        document.getElementById("home").scrollIntoView({
            behavior: "smooth"
        });
    });
}

// ============================
// CARROSSEL DE FOTOS
// ============================

const fotos = [
    "Fotos/Foto 1.jpeg",
    "Fotos/Foto 2.jpeg",
    "Fotos/Foto 3.jpeg",
    "Fotos/Foto 4.jpeg",
    "Fotos/Foto 5.jpeg",
    "Fotos/Foto 6.jpeg",
    "Fotos/Foto 7.jpeg",
];

let indiceAtual = 0;

const fotoAtual = document.getElementById("fotoAtual");

document.getElementById("next").addEventListener("click", () => {

    indiceAtual++;

    if(indiceAtual >= fotos.length){
        indiceAtual = 0;
    }

    fotoAtual.src = fotos[indiceAtual];
});

document.getElementById("prev").addEventListener("click", () => {

    indiceAtual--;

    if(indiceAtual < 0){
        indiceAtual = fotos.length - 1;
    }

    fotoAtual.src = fotos[indiceAtual];
});