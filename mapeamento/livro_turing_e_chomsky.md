# Mapeamento: `Livro.pdf` — Máquinas de Turing e Hierarquia de Chomsky

> **Fonte:** *Linguagens Formais e Autômatos* (3ª edição) — Paulo Blauth Menezes (UFRGS / Editora Sagra Luzzatto).

---

## Parte 1: Todos os Tipos de Máquina de Turing (Capítulo 4)

### 1.1 Máquina de Turing Padrão (Determinística, Fita Infinita à Direita) — Seção 4.1

Proposta por Alan Turing em 1936 como modelo formal de procedimento efetivo, algoritmo ou função computável.

**Estrutura física:**
- **Fita:** usada simultaneamente como entrada, saída e memória de trabalho. Finita à esquerda (com marcador de início `©`) e infinita à direita (preenchida com símbolo branco `B`).
- **Unidade de Controle:** número finito e predefinido de estados, com uma cabeça de leitura/gravação que lê um símbolo, grava um novo símbolo e move uma célula para a esquerda (`E`) ou direita (`D`).
- **Programa / Função de Transição ($\delta$):** determina o novo estado, o símbolo gravado e o sentido do movimento.

**Definição Formal (8-upla):**
$$M = (\Sigma, Q, \delta, q_0, F, V, B, \text{©})$$
- $\Sigma$: alfabeto de símbolos de entrada.
- $Q$: conjunto finito de estados possíveis.
- $\delta: Q \times (\Sigma \cup V \cup \{B, \text{©}\}) \to Q \times (\Sigma \cup V \cup \{B, \text{©}\}) \times \{E, D\}$ (função parcial).
- $q_0 \in Q$: estado inicial.
- $F \subseteq Q$: conjunto de estados finais.
- $V$: alfabeto auxiliar (pode ser vazio).
- $B$: símbolo especial *branco*.
- $\text{©}$: marcador de início da fita (ocorre exatamente uma vez, na célula mais à esquerda).

**Condições de Parada e Conjuntos de Palavras:**
- **ACEITA(M):** máquina atinge um estado final $q \in F$ e pára.
- **REJEITA(M):** $\delta$ é indefinida para `(estado, símbolo)` OU tenta mover à esquerda (`E`) estando já na célula mais à esquerda.
- **LOOP(M):** máquina processa indefinidamente sem atingir condição de parada.
- Propriedade: $\text{ACEITA}(M) \cup \text{REJEITA}(M) \cup \text{LOOP}(M) = \Sigma^*$ (conjuntos disjuntos dois a dois).

**Exemplo do Livro (Exemplo 1, p. 136-137):**
$M_1$ reconhece $L_1 = \{a^n b^n \mid n \ge 0\}$ marcando cada `a` com `A` e buscando o `b` correspondente para marcar com `B`, com $\text{LOOP}(M_1) = \emptyset$.

---

### 1.2 Modelos Equivalentes à Máquina de Turing — Seção 4.2

Todos os modelos abaixo possuem **exatamente o mesmo poder computacional** que a Máquina de Turing padrão (reforçando a **Hipótese de Church-Turing**, Seção 4.3).

| Tipo / Variante | Descrição Estrutural | Relação de Poder Computacional |
| :--- | :--- | :--- |
| **1. Máquina de Turing Padrão (MT)** | 1 fita finita à esquerda e infinita à direita, 1 cabeça, determinística. | Modelo de referência (Tipo 0). |
| **2. MT Não-Determinística (MTN)** | $\delta$ retorna um conjunto de transições possíveis (múltiplos caminhos alternativos). Aceita se ao menos um caminho atingir estado final. | Equivalente à MT padrão. Não aumenta o poder computacional. |
| **3. MT com Fita Infinita à Esquerda e à Direita** | A fita é infinita em ambas as direções (sem marcador de início à esquerda). | Equivalente à MT padrão. Simulada dobrando a fita (células pares = direita, ímpares = esquerda; Fig. 4.5). |
| **4. MT com Múltiplas Fitas** | Possui $k$ fitas infinitas à esquerda e à direita e $k$ cabeças independentes. A entrada inicia na fita 1 e as demais iniciam em branco. $\delta$ lê todas as $k$ cabeças, grava nas $k$ fitas, move cada cabeça independentemente e muda para 1 novo estado. | Equivalente à MT padrão. |
| **5. MT Multidimensional** | A fita linear é substituída por um arranjo $k$-dimensional, infinito em todas as $2k$ direções. | Equivalente à MT padrão. |
| **6. MT com Múltiplas Cabeças** | Possui $k$ cabeças de leitura/gravação independentes sobre uma **mesma fita**. A transição depende do estado e dos $k$ símbolos lidos simultaneamente. | Equivalente à MT padrão. |
| **7. Combinações de Modificações** | Ex.: MT não-determinística com múltiplas fitas e múltiplas cabeças. | Equivalente à MT padrão (pode ser simulada por uma MT tradicional). |
| **8. Autômato com Duas Pilhas (A2P) e Múltiplas Pilhas (AnP, $n > 2$)** | Autômato com Pilha estendido para 2 ou mais pilhas (com ou sem não-determinismo). | Equivalente à MT padrão! Uma pilha simula a parte esquerda da fita e a outra a parte direita. |
| **9. Autômato Infinito (Exercício 4.10)** | Autômato Finito modificado permitindo conjunto infinito de estados. | Equivalente à MT padrão. |
| **10. MT com Apenas Dois Estados (Exercício 4.14)** | Redução do número de estados para 2 compensando com aumento do alfabeto auxiliar $V$. | Equivalente à MT padrão (a fita é suficiente como memória). |

---

### 1.3 Máquina de Turing com Fita Limitada (Autômato Limitado Linearmente / ALL) — Seção 4.7

Também chamada de **Autômato Limitado Linearmente (ALL)** ou **Autômato de Fita Limitada**.

- **Característica principal:** a fita é **limitada ao tamanho da palavra de entrada** mais duas células contendo marcadores de início (`©`) e fim (`†`) de fita.
- **Não-determinismo:** como é um problema em aberto se o não-determinismo aumenta o poder computacional das MTs com fita limitada, sua definição formal inclui não-determinismo.

**Definição Formal (8-upla, Definição 4.12):**
$$M = (\Sigma, Q, \delta, q_0, F, V, \text{©}, \dagger)$$
- $\delta: Q \times (\Sigma \cup V \cup \{\text{©}, \dagger\}) \to 2^{Q \times (\Sigma \cup V \cup \{\text{©}, \dagger\}) \times \{E, D\}}$ (não-determinística e parcial).
- $\text{©}$: marcador de início de fita.
- $\dagger$: marcador de fim de fita.

**Poder Computacional:**
- **Teorema 4.13:** $L$ é uma **Linguagem Sensível ao Contexto (Tipo 1)** se, e somente se, $L$ é reconhecida por uma Máquina de Turing com Fita Limitada.
- **Exemplo do Livro (Exemplo 6, Fig. 4.8):** $L = \{ww \mid w \in \{a, b\}^*\}$ é reconhecida por uma MT com Fita Limitada não-determinística (que marca o início da primeira metade com `X` e tenta adivinhar não-deterministicamente o início da segunda metade com `Y`, comparando-as em seguida).

---

### 1.4 Máquinas de Turing como Reconhecedores: Linguagens Recursivas vs. Enumeráveis Recursivamente (Seção 4.4)

| Classe | Definição via MT | Parada | Fechamento para Complemento |
| :--- | :--- | :--- | :--- |
| **Linguagem Enumerável Recursivamente (Tipo 0)** | Aceita por alguma MT $M$ ($\text{ACEITA}(M) = L$). | Pode entrar em **loop infinito** para palavras $w \notin L$. | **Não** é fechada (Teorema 4.3 exibe $L = \{X_i \mid X_i \text{ não é aceita por } T_i\}$). |
| **Linguagem Recursiva (Decidível)** | Existe MT $M$ tal que $\text{ACEITA}(M) = L$ e $\text{REJEITA}(M) = \Sigma^* - L$ ($\text{LOOP}(M) = \emptyset$). | **Sempre pára** para qualquer entrada. | **Sim**, é fechada (Teorema 4.5: basta inverter ACEITA/REJEITA). |

- **Teorema 4.6:** $L$ é Recursiva $\iff L$ e $\Sigma^* - L$ são Enumeráveis Recursivamente.
- **Teorema 4.7:** A classe das Linguagens Recursivas está **contida propriamente** na classe das Linguagens Enumeráveis Recursivamente (ex.: $L = \{X_i \mid X_i \text{ é aceita por } T_i\}$ é Enumerável Recursivamente, mas não é Recursiva).

---

## Parte 2: Hierarquia de Chomsky (Introdução p. 5, Seção 4.4 e Capítulo 5)

Proposta por Noam Chomsky na década de 1950, classifica as linguagens formais em 4 níveis de inclusão própria:

$$\text{Tipo 3 (Regulares)} \subset \text{Tipo 2 (Livres do Contexto)} \subset \text{Tipo 1 (Sensíveis ao Contexto)} \subset \text{Recursivas} \subset \text{Tipo 0 (Enumeráveis Recursivamente)}$$

*(Nota: Na Hierarquia de Chomsky clássica — Fig. 1.1 e Fig. 5.1 — os 4 tipos são 3, 2, 1 e 0; a Fig. 4.6 insere as Linguagens Recursivas entre as Livres do Contexto/Sensíveis ao Contexto e as Enumeráveis Recursivamente.)*

### Quadro Comparativo Completo da Hierarquia de Chomsky

| Nível | Classe de Linguagem | Formalismo Gerador (Gramática) | Restrição nas Produções ($\alpha \to \beta$) | Formalismo Reconhecedor (Autômato) | Exemplo Clássico |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tipo 3** | **Linguagens Regulares** | Gramática Regular (GLD, GLE, GLUD, GLUE) e Expressão Regular | $A \to wB$ ou $A \to w$ (GLD); $A \to Bw$ ou $A \to w$ (GLE), com $\|w\| \le 1$ nas unitárias | **Autômato Finito** (AFD, AFN, AF$\varepsilon$; Mealy/Moore com saída) | $a^n$, $(a+b)^*(aa+bb)$ |
| **Tipo 2** | **Linguagens Livres do Contexto (LLC)** | Gramática Livre do Contexto (GLC) | $A \to \alpha$, onde $A \in V$ (exatamente 1 variável à esquerda) e $\alpha \in (V \cup T)^*$ | **Autômato com Pilha (AP)** (Não-determinístico; APD reconhece subclasse própria LLCD) | $\{a^n b^n \mid n \ge 0\}$, parênteses balanceados |
| **Tipo 1** | **Linguagens Sensíveis ao Contexto (LSC)** | Gramática Sensível ao Contexto (GSC) | $\alpha \to \beta$, com $\alpha \in (V \cup T)^+$, $\beta \in (V \cup T)^*$ e $\|\alpha\| \le \|\beta\|$ (exceto $S \to \varepsilon$ se $S$ não aparece à direita) | **MT com Fita Limitada** (Autômato Limitado Linearmente — ALL) | $\{a^n b^n c^n \mid n \ge 0\}$, $\{ww \mid w \in \{a,b\}^*\}$ |
| **Subclasse de Tipo 0** | **Linguagens Recursivas** | *(Definida via reconhecimento)* | *(Não há restrição gramatical simples específica)* | **Máquina de Turing que sempre pára** ($\text{LOOP}(M) = \emptyset$) | Toda LSC é Recursiva; problemas decidíveis |
| **Tipo 0** | **Linguagens Enumeráveis Recursivamente** | Gramática Irrestrita (Tipo 0) | $\alpha \to \beta$ sem restrições ($\alpha \in (V \cup T)^+$, $\beta \in (V \cup T)^*$) | **Máquina de Turing** (padrão ou qualquer modelo equivalente) | $\{X_i \mid X_i \text{ é aceita por } T_i\}$ (não-recursiva) |

### Conclusões do Capítulo 5 (Hierarquia e Limitações)
- **Linguagens Naturais:** GLCs modelam bem a sintaxe básica, mas possuem problemas indecidíveis (como verificar se uma GLC é ambígua).
- **Linguagens de Programação:**
  - Análise Léxica $\to$ Linguagens Regulares (AFD / Expressões Regulares).
  - Análise Sintática $\to$ Linguagens Livres do Contexto (especialmente LLCD / APD, reconhecíveis em tempo linear $O(n)$).
  - Validações dependentes de contexto (declaração antes do uso, verificação de tipos, $\{wcw\}$) $\to$ fogem das LLCs, exigindo análise semântica ou formalismos mais fortes.
- **Além da Hierarquia de Chomsky:** o livro introduz **Gramáticas de Grafos** (Exemplo do PacMan, Fig. 5.2–5.4) para linguagens não-lineares / $n$-dimensionais, sistemas concorrentes e distribuídos.
