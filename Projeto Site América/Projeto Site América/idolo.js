
const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const fechar = document.querySelector(".fechar");
const modalImagem = document.getElementById("modal-img");
const modalNome = document.getElementById("modal-nome");
const modalPosicao = document.getElementById("modal-posicao");
const modalPeriodo = document.getElementById("modal-periodo");
const modalJogos = document.getElementById("modal-jogos");
const modalGols = document.getElementById("modal-gols");
const modalTitulos = document.getElementById("modal-titulos");
const modalTexto = document.getElementById("modal-texto");

const idolos = {

    "jair-bala": {

        nome: "Jair Bala",

        imagem: "img/Jair Bala.jpg",

        posicao: "Atacante",

        periodo: "1964 - 1971",

        jogos: "495",

        gols: "146",

        titulos: "Campeonato Mineiro de 1971",

        historia: "Considerado o maior ídolo da história do América Mineiro, Jair Bala encantou a torcida com sua técnica, liderança e grande capacidade de marcar gols."

    },

    "euller": {

        nome: "Euller",

        imagem: "img/Euller.jpg",

        posicao: "Atacante",

        periodo: "1993 - 1995",

        jogos: "118",

        gols: "56",

        titulos: "Campeonato Mineiro de 1993",

        historia: "Conhecido como 'Filho do Vento', Euller encantou a torcida americana com sua velocidade, habilidade e muitos gols."

    },

    "milagres": {

        nome: "Milagres",

        imagem: "img/Milagres.jpg",

        posicao: "Goleiro",

        periodo: "1972 - 1985",

        jogos: "372",

        gols: "-",

        titulos: "Campeonato Mineiro de 1971",

        historia: "Milagres tornou-se um dos maiores goleiros da história do América, sendo lembrado pelas grandes defesas e pela identificação com o clube."

    },

    "palhinha": {

        nome: "Palhinha",

        imagem: "img/Palhinha.png",

        posicao: "Atacante",

        periodo: "1988 - 1992",

        jogos: "127",

        gols: "55",

        titulos: "Campeonato Brasileiro Série B de 1997",

        historia: "Palhinha destacou-se como um dos principais atacantes do América, deixando sua marca com muitos gols e atuações decisivas."

    },

    "juninho": {

        nome: "Juninho",

        imagem: "img/Juninho.png",

        posicao: "Meia",

        periodo: "2016 - 2021",

        jogos: "200",

        gols: "28",

        titulos: "Série B de 2017",

        historia: "Juninho tornou-se um dos grandes líderes da história recente do América, sendo referência técnica e exemplo de dedicação."

    }

};
cards.forEach(card => {
    card.addEventListener("click", () => {
        const idolo = card.dataset.idolo;
        const dados = idolos[idolo];
        modalImagem.src = dados.imagem;
        modalImagem.alt = dados.nome;

        modalNome.textContent = dados.nome;
        modalPosicao.textContent = "⚽ Posição: " + dados.posicao;
        modalPeriodo.textContent = "📅 Período: " + dados.periodo;
        modalJogos.textContent = "🏟 Jogos: " + dados.jogos;
        modalGols.textContent = "🥅 Gols: " + dados.gols;
        modalTitulos.textContent = "🏆 Títulos: " + dados.titulos;
        modalTexto.textContent = dados.historia;
        modal.style.display = "flex";

    });

});
fechar.addEventListener("click", () => {

    modal.style.display = "none";

});
window.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        modal.style.display = "none";

    }

});