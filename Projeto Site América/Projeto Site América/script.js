
document.addEventListener("DOMContentLoaded", () => {
    const botaoMenu = document.getElementById("menuBtn");
    const abas = document.getElementById("abas");

    if (botaoMenu && abas) {
        botaoMenu.addEventListener("click", () => {
            const aberto = abas.classList.toggle("aberta");
            botaoMenu.setAttribute("aria-expanded", aberto);
        });

        // Fecha o menu móvel automaticamente ao clicar em um link
        abas.querySelectorAll(".abas__item").forEach((aba) => {
            aba.addEventListener("click", () => {
                abas.classList.remove("aberta");
                botaoMenu.setAttribute("aria-expanded", "false");
            });
        });
    }
    function animarContador(elemento) {
        const valorDestino = parseInt(elemento.dataset.contador, 10);
        const tempoDuracao = 1500; // Tempo em milissegundos
        const tempoInicial = performance.now();

        function atualizarNumero(tempoAtual) {
            const progresso = Math.min((tempoAtual - tempoInicial) / tempoDuracao, 1);
            const valorAtual = Math.floor(progresso * valorDestino);
            
            elemento.textContent = valorAtual;

            if (progresso < 1) {
                requestAnimationFrame(atualizarNumero);
            } else {
                elemento.textContent = valorDestino; // Garante o valor exato no final
            }
        }
        requestAnimationFrame(atualizarNumero);
    }
    const observadorEfeito = new IntersectionObserver(
        (entradas, observador) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    entrada.target.querySelectorAll("[data-contador]").forEach(animarContador);
                    observador.unobserve(entrada.target);
                }
            });
        },
        { threshold: 0.2 }
    );
    document.querySelectorAll(".js-reveal").forEach((el) => observadorEfeito.observe(el));
    document.querySelectorAll(".hero__numeros [data-contador]").forEach(animarContador);
});