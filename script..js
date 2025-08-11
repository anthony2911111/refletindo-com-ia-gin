// Lista de perguntas sobre Inteligência Artificial
const perguntas = [
    {
        pergunta: "Qual é o objetivo principal da Inteligência Artificial?",
        alternativas: [
            "A) Substituir completamente os humanos",
            "B) Criar sistemas que possam aprender e tomar decisões",
            "C) Aumentar o consumo de energia no mundo",
            "D) Dominar o planeta"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Qual destas é uma subárea da IA focada em ensinar máquinas a aprender com dados?",
        alternativas: [
            "A) Redes de Computadores",
            "B) Machine Learning",
            "C) Engenharia de Software",
            "D) Design Gráfico"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Qual empresa criou o modelo de IA chamado ChatGPT?",
        alternativas: [
            "A) Google",
            "B) OpenAI",
            "C) Microsoft",
            "D) IBM"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "O que é visão computacional?",
        alternativas: [
            "A) Um novo tipo de óculos",
            "B) Técnica para fazer máquinas entenderem imagens e vídeos",
            "C) Programa para editar fotos",
            "D) Uma câmera de segurança"
        ],
        respostaCorreta: 1
    },
    {
        pergunta: "Qual é um risco potencial do uso de IA?",
        alternativas: [
            "A) Automação de tarefas repetitivas",
            "B) Viés e discriminação nos algoritmos",
            "C) Processamento de dados mais rápido",
            "D) Tradução automática de textos"
        ],
        respostaCorreta: 1
    }
];

// Elementos HTML
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");
const botaoReiniciar = document.getElementById("reiniciar");

let indiceAtual = 0;
let pontuacao = 0;

// Função para mostrar a pergunta
function mostrarPergunta() {
    const perguntaAtual = perguntas[indiceAtual];
    caixaPerguntas.textContent = perguntaAtual.pergunta;
    caixaAlternativas.innerHTML = "";

    perguntaAtual.alternativas.forEach((alternativa, index) => {
        const botao = document.createElement("button");
        botao.textContent = alternativa;
        botao.addEventListener("click", () => verificarResposta(index));
        caixaAlternativas.appendChild(botao);
    });
}

// Função para verificar resposta
function verificarResposta(indiceEscolhido) {
    if (indiceEscolhido === perguntas[indiceAtual].respostaCorreta) {
        pontuacao++;
    }

    indiceAtual++;
    if (indiceAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

// Função para mostrar resultado final
function mostrarResultado() {
    caixaPerguntas.textContent = "Quiz finalizado!";
    caixaAlternativas.innerHTML = "";
    textoResultado.textContent = `Você acertou ${pontuacao} de ${perguntas.length} perguntas.`;
    botaoReiniciar.hidden = false;
}

// Reiniciar jogo
botaoReiniciar.addEventListener("click", () => {
    indiceAtual = 0;
    pontuacao = 0;
    botaoReiniciar.hidden = true;
    mostrarPergunta();
});

// Iniciar quiz
mostrarPergunta();

