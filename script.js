const startBtn = document.getElementById("startBtn");
const landing = document.getElementById("landing");
const story = document.getElementById("story");
const finalScreen = document.getElementById("final");
const textContainer = document.getElementById("textContainer");
const music = document.getElementById("music");

const messages = [

"Carregando filme...",

"██████████░ 99%",

"███████████ 100%",

"",

"Antes do filme começar...",

"Tem uma coisa que eu preciso te contar.",

"Na verdade...",

"Eu menti.",

"Porque o que você vai assistir agora é um filme feito apenas para você",

"",

"Há 4 anos você entrou na minha vida.",

"E há 4 meses você voltou a ser a razao dela.",

"E desde então os meus dias ficaram mais leves.",

"As minhas risadas ficaram mais sinceras.",

"E os momentos simples ganharam um significado que antes eu não conhecia.",

"",

"Mesmo distante...",

"Você consegue estar presente.",

"Nas minhas manhãs.",

"Nos meus pensamentos.",

"Nos meus dias bons.",

"E principalmente nos dias difíceis.",

"",

"Você se tornou meu bom dia favorito.",

"Minha conversa favorita.",

"Minha notificação favorita.",

"Minha pessoa favorita.",

"",

"Obrigado por cada conversa.",

"Obrigado por cada risada.",

"Obrigado por cada momento.",

"Obrigado por escolher ficar.",

"",

"Feliz Dia dos Namorados ❤️",

"",

"Fim?",

"",

"Ainda não.",

"",

"Porque eu quero continuar escrevendo essa história com você.",

"",

"Se eu pudesse escolher novamente...",

"Eu escolheria você.",

"",

"De novo.",

"E de novo.",

"Do seu Bombomzinho. ❤️"

];

startBtn.addEventListener("click", async () => {

    landing.classList.add("hidden");
    story.classList.remove("hidden");

    try {
        music.volume = 0.4;
        await music.play();
    } catch {}

    for (const msg of messages) {

        await typeWriter(msg);

        // Tempo menor entre frases
        await sleep(1400);

        textContainer.style.opacity = "0";

        await sleep(250);

        textContainer.innerHTML = "";

        textContainer.style.opacity = "1";
    }

    story.classList.add("hidden");
    finalScreen.classList.remove("hidden");
});

async function typeWriter(text) {

    textContainer.innerHTML = "";

    // Digitação mais rápida
    for (let i = 0; i < text.length; i++) {

        textContainer.innerHTML += text.charAt(i);

        await sleep(20);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}