const QUIZ_QUESTIONS = [
  {
    topic: "Hierarquia de Chomsky",
    q: "Qual classe de linguagens na Hierarquia de Chomsky é reconhecida por uma Máquina de Turing com Fita Limitada (ALL)?",
    options: [
      "Tipo 3 — Linguagens Regulares",
      "Tipo 2 — Linguagens Livres do Contexto",
      "Tipo 1 — Linguagens Sensíveis ao Contexto",
      "Tipo 0 — Linguagens Enumeráveis Recursivamente"
    ],
    answer: 2,
    explain: "Pelo Teorema 4.13 do livro, L é Sensível ao Contexto (Tipo 1) se, e somente se, é reconhecida por uma MT com Fita Limitada (Autômato Limitado Linearmente)."
  },
  {
    topic: "Máquinas de Turing",
    q: "Qual das modificações abaixo AUMENTA o poder computacional em relação à Máquina de Turing padrão?",
    options: [
      "Adicionar não-determinismo (MTN)",
      "Usar múltiplas fitas e múltiplas cabeças",
      "Substituir a fita por um Autômato com Duas Pilhas (A2P)",
      "Nenhuma delas — todas são equivalentes à MT padrão"
    ],
    answer: 3,
    explain: "Na Seção 4.2 do livro, todas essas variantes (MTN, múltiplas fitas, múltiplas cabeças, fita bilateral, multidimensional, A2P/AnP) possuem exatamente o mesmo poder computacional da MT padrão."
  },
  {
    topic: "Máquinas de Turing",
    q: "Qual é a diferença fundamental entre Linguagens Recursivas e Enumeráveis Recursivamente?",
    options: [
      "Linguagens Recursivas são reconhecidas por MTs que sempre páram para qualquer entrada (LOOP = ∅)",
      "Linguagens Recursivas não são fechadas para complemento",
      "Enumeráveis Recursivamente exigem duas fitas",
      "Não há diferença; são sinônimos"
    ],
    answer: 0,
    explain: "Uma linguagem Recursiva possui uma MT decisora que sempre pára (aceita ou rejeita, sem entrar em loop). Já uma Enumerável Recursivamente pode entrar em loop para palavras fora da linguagem."
  },
  {
    topic: "Autômatos com Pilha",
    q: "Nos Autômatos com Pilha (AP), o não-determinismo aumenta o poder computacional?",
    options: [
      "Não, APD e APN reconhecem exatamente as mesmas linguagens",
      "Sim! APN reconhece toda LLC, enquanto APD reconhece apenas as LLCD",
      "Não, pois a pilha já simula o não-determinismo",
      "Sim, APN equivale à Máquina de Turing"
    ],
    answer: 1,
    explain: "Diferente dos Autômatos Finitos, nos APs o não-determinismo é essencial (ex.: {wwᴿ} só é reconhecida por APN). Para equivaler à MT, são necessárias duas pilhas (A2P)."
  },
  {
    topic: "Autômatos Finitos",
    q: "Na Máquina de Mealy e na Máquina de Moore, onde ficam associadas as saídas respectivamente?",
    options: [
      "Mealy: nos estados; Moore: nas transições",
      "Mealy: nas transições; Moore: nos estados",
      "Ambas associam saídas apenas aos estados finais",
      "Ambas usam uma pilha auxiliar para saída"
    ],
    answer: 1,
    explain: "Na Máquina de Mealy a saída é gerada nas transições (Q × Σ → Q × Δ*), enquanto na Máquina de Moore a saída é associada aos estados (δS: Q → Δ*)."
  },
  {
    topic: "GLC",
    q: "Qual algoritmo de reconhecimento de GLC usa uma tabela triangular bottom-up e exige a gramática na Forma Normal de Chomsky (FNC)?",
    options: [
      "Algoritmo de Early",
      "Autômato com Pilha Descendente",
      "Algoritmo de Cocke-Younger-Kasami (CYK)",
      "Algoritmo de Minimização"
    ],
    answer: 2,
    explain: "O algoritmo CYK constrói uma tabela triangular bottom-up em tempo O(|w|³) a partir de uma GLC na Forma Normal de Chomsky (A → BC ou A → a)."
  },
  {
    topic: "GLC",
    q: "Qual ordem é recomendada para combinar simplificações de uma GLC sem gerar símbolos inúteis ou produções vazias indesejadas?",
    options: [
      "Símbolos inúteis → A → B → Produções vazias",
      "Produções vazias → Produções A → B → Símbolos inúteis",
      "A ordem não importa",
      "A → B → Símbolos inúteis → Produções vazias"
    ],
    answer: 1,
    explain: "Conforme Seção 3.4 do livro: primeiro excluir produções vazias, depois produções unitárias (A → B) e por fim símbolos inúteis."
  },
  {
    topic: "Hierarquia de Chomsky",
    q: "A classe das Linguagens Livres do Contexto (Tipo 2) NÃO é fechada para quais operações?",
    options: [
      "União e Concatenação",
      "Interseção e Complemento",
      "União e Fecho de Kleene",
      "Todas as operações são fechadas"
    ],
    answer: 1,
    explain: "Teorema 3.22: LLC é fechada para união e concatenação, mas NÃO é fechada para interseção (ex.: {aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ}) nem para complemento."
  }
];

const FLASHCARDS = [
  { front: "8-upla da Máquina de Turing Padrão", back: "M = (Σ, Q, δ, q₀, F, V, B, ©)\nonde δ: Q × (Σ ∪ V ∪ {B, ©}) → Q × (Σ ∪ V ∪ {B, ©}) × {E, D}" },
  { front: "8-upla do ALL (MT Fita Limitada)", back: "M = (Σ, Q, δ, q₀, F, V, ©, †)\nNão-determinística, com marcadores de início (© / [) e fim († / ])." },
  { front: "Forma Normal de Chomsky (FNC)", back: "Todas as produções são da forma:\nA → BC  ou  A → a\n(A, B, C variáveis; a terminal)." },
  { front: "Forma Normal de Greibach (FNG)", back: "Todas as produções são da forma:\nA → aα\n(a é terminal e α é palavra de variáveis)." },
  { front: "Hipótese de Church-Turing", back: "A capacidade de computação da Máquina de Turing é o limite máximo que pode ser atingido por qualquer dispositivo de computação." },
  { front: "Hierarquia de Chomsky (Inclusões)", back: "Tipo 3 (Regulares) ⊂ Tipo 2 (LLC) ⊂ Tipo 1 (LSC) ⊂ Recursivas ⊂ Tipo 0 (Enumeráveis Recursivamente)" },
  { front: "Autômato com Duas Pilhas (A2P)", back: "Equivale em poder computacional à Máquina de Turing! AnP (n > 2) também equivale a A2P." },
  { front: "Critério de Linguagem Sensível ao Contexto (GSC)", back: "Produções α → β com |α| ≤ |β| (exceto S → ε, caso S não apareça no lado direito de nenhuma produção)." }
];

document.addEventListener("DOMContentLoaded", () => {
  // Quiz
  let qIndex = 0;
  let score = 0;
  let answered = false;

  const qTitle = document.getElementById("quiz-question");
  const qTopic = document.getElementById("quiz-topic");
  const qOptions = document.getElementById("quiz-options");
  const qFeedback = document.getElementById("quiz-feedback");
  const qNext = document.getElementById("quiz-next");
  const qScore = document.getElementById("quiz-score");

  function renderQuestion() {
    if (!qTitle) return;
    answered = false;
    qFeedback.textContent = "";
    qNext.style.display = "none";

    if (qIndex >= QUIZ_QUESTIONS.length) {
      qTopic.textContent = "Concluído";
      qTitle.textContent = `Você acertou ${score} de ${QUIZ_QUESTIONS.length} questões!`;
      qOptions.innerHTML = `<button class="btn" id="quiz-restart" type="button">Refazer Simulado</button>`;
      document.getElementById("quiz-restart").addEventListener("click", () => {
        qIndex = 0;
        score = 0;
        renderQuestion();
      });
      return;
    }

    const item = QUIZ_QUESTIONS[qIndex];
    qTopic.textContent = `Questão ${qIndex + 1}/${QUIZ_QUESTIONS.length} • ${item.topic}`;
    qTitle.textContent = item.q;
    qScore.textContent = `Pontuação: ${score}`;
    qOptions.innerHTML = "";

    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const allBtns = qOptions.querySelectorAll(".quiz-option");
        allBtns.forEach((b) => (b.disabled = true));
        if (idx === item.answer) {
          btn.classList.add("correct");
          score++;
          qFeedback.textContent = "Correto! " + item.explain;
        } else {
          btn.classList.add("wrong");
          allBtns[item.answer].classList.add("correct");
          qFeedback.textContent = "Incorreto. " + item.explain;
        }
        qScore.textContent = `Pontuação: ${score}`;
        qNext.style.display = "inline-block";
      });
      qOptions.appendChild(btn);
    });
  }

  if (qNext) {
    qNext.addEventListener("click", () => {
      qIndex++;
      renderQuestion();
    });
    renderQuestion();
  }

  // Flashcards
  let fIndex = 0;
  let flipped = false;
  const fcBox = document.getElementById("flashcard-box");
  const fcFront = document.getElementById("flashcard-text");
  const fcHint = document.getElementById("flashcard-hint");
  const fcPrev = document.getElementById("fc-prev");
  const fcNext = document.getElementById("fc-next");
  const fcCount = document.getElementById("fc-count");

  function renderFlashcard() {
    if (!fcBox) return;
    const card = FLASHCARDS[fIndex];
    fcCount.textContent = `Card ${fIndex + 1} de ${FLASHCARDS.length}`;
    fcFront.style.whiteSpace = "pre-line";
    fcFront.textContent = flipped ? card.back : card.front;
    fcHint.textContent = flipped ? "Resposta (clique para ver a pergunta)" : "Pergunta (clique para virar)";
  }

  if (fcBox) {
    fcBox.addEventListener("click", () => {
      flipped = !flipped;
      renderFlashcard();
    });
    fcPrev.addEventListener("click", () => {
      fIndex = (fIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
      flipped = false;
      renderFlashcard();
    });
    fcNext.addEventListener("click", () => {
      fIndex = (fIndex + 1) % FLASHCARDS.length;
      flipped = false;
      renderFlashcard();
    });
    renderFlashcard();
  }
});
