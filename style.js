const canvas = document.getElementById('pixelCanvas');
const ctx = canvas.getContext('2d');
const textoAgro = document.getElementById('textoAgro');

// Define o tamanho do canvas para ocupar a tela toda
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particulas = [];

// Todos os textos que você enviou organizados em ordem
const textos = [
    "O agronegócio é o conjunto de operações e atividades econômicas que envolvem a cadeia produtiva agropecuária, desde o fornecimento de insumos (sementes, fertilizantes e maquinários) até o cultivo, processamento industrial, distribuição e comercialização final dos produtos. Ele representa cerca de 24% do PIB brasileiro e movimenta mais de R$ 2,6 trilhões anualmente.",
    "Destaques e Impacto Regional\n\nImportância Local: Com o Porto de Paranaguá sendo um dos principais canais de escoamento do país, o Estado do Paraná é um dos líderes na produção nacional de grãos (soja, milho) e o maior produtor de carne de frango do Brasil. [1].",
    "Protagonismo Global: O Brasil é o maior exportador mundial de soja e carne bovina e de frango, tendo a China como principal parceiro comercial. [1].",
    "Conclusão: Unindo tecnologia digital, precisão de dados e a força do campo, o agronegócio brasileiro se consolida como o motor que alimenta o mundo e move o futuro!"
];

let indiceTexto = -1;

// Classe para gerenciar os pixels individuais
class Pixel {
    constructor(x, y, eMovivel = false) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || Math.random() * canvas.height;
        this.size = Math.random() * 5 + 2; // Tamanho do pixel quadrado
        
        if (!eMovivel) {
            // Pixels lentos flutuando ao fundo
            this.speedX = Math.random() * 0.8 - 0.4;
            this.speedY = Math.random() * 0.8 - 0.4;
        } else {
            // Pixels rápidos gerados pelo clique (interação)
            this.speedX = Math.random() * 8 - 4;
            this.speedY = Math.random() * 8 - 4;
        }

        // Cores temáticas: variações de verde, amarelo/ouro e branco
        const coresAgro = ['#4caf50', '#81c784', '#2e7d32', '#ffeb3b', '#fbc02d', '#ffffff'];
        this.color = coresAgro[Math.floor(Math.random() * coresAgro.length)];
        this.alpha = 1;
        this.eMovivel = eMovivel;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (!this.eMovivel) {
            // Rebater nas bordas da tela se for do fundo
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        } else {
            // Se for do clique, vai sumindo gradualmente (efeito rastro)
            this.alpha -= 0.02;
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size); // Desenha um quadrado (pixel)
        ctx.restore();
    }
}

// Preenche o fundo com os primeiros pixels flutuantes
function iniciar() {
    particulas = [];
    for (let i = 0; i < 80; i++) {
        particulas.push(new Pixel(null, null, false));
    }
}

// Controla a animação na tela
function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = particulas.length - 1; i >= 0; i--) {
        particulas[i].update();
        particulas[i].draw();

        // Remove pixels que sumiram por completo após o clique
        if (particulas[i].eMovivel && particulas[i].alpha <= 0) {
            particulas.splice(i, 1);
        }
    }
    requestAnimationFrame(animar);
}

// INTERAÇÃO AO CLICAR NA TELA
window.addEventListener('click', (evento) => {
    // 1. Avança e muda o texto com uma transição rápida
    indiceTexto = (indiceTexto + 1) % textos.length;
    textoAgro.style.opacity = 0;
    
    setTimeout(() => {
        textoAgro.innerText = textos[indiceTexto];
        textoAgro.style.opacity = 1;
    }, 150);

    // 2. Cria uma explosão de vários pixels no local exato do clique
    for (let i = 0; i < 40; i++) {
        particulas.push(new Pixel(evento.clientX, evento.clientY, true));
    }
});

// Ajusta o tamanho caso a janela mude de dimensão
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    iniciar();
});

iniciar();
animar();