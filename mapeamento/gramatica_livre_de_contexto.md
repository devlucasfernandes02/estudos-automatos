# Gramática Livre de Contexto (GLC) — Mapeamento Consolidado

Este documento consolida e organiza por arquivo/seção o conteúdo dos quatro materiais em PDF sobre **Gramáticas Livres de Contexto (GLC)**:

1. `gramatica_livre_de_contexto.pdf` (Parte 1) — Definição formal, linguagem gerada, exemplos, exercícios e árvores de derivação.
2. `gramatica_livre_de_contexto_2.pdf` (Parte 2) — Ambiguidade, linguagens inerentemente ambíguas, árvores sintáticas e simplificação de GLCs.
3. `gramatica_livre_de_contexto_3.pdf` (Parte 3) — Formas Normais e transformação para a Forma Normal de Chomsky (FNC).
4. `gramatica_livre_de_contexto_Geral.pdf` — Compilado geral dos três arquivos anteriores **mais** a seção exclusiva de **Forma Normal de Greibach (FNG)** com algoritmo, exemplo e exercícios resolvidos.

---

## 1. `gramatica_livre_de_contexto.pdf` (Parte 1: Fundamentos e Árvores de Derivação)

### 1.1 Definição Formal de Gramática Livre de Contexto (GLC)

Uma gramática $G = (V, T, S, P)$ (ou $\mathcal{G} = (\mathcal{V}, \mathcal{T}, \mathcal{P}, S)$) é uma **Gramática Livre de Contexto (GLC)** se todas as suas produções em $P$ são da forma:

$$A \to \alpha \quad \text{onde } A \in V \text{ e } \alpha \in (V \cup T)^*$$

**Componentes da 4-tupla:**
- $V$ ($\mathcal{V}$): conjunto finito de símbolos **não terminais** (ou **variáveis**).
- $T$ ($\mathcal{T}$): conjunto finito de símbolos **terminais** ($V \cap T = \emptyset$).
- $P$ ($\mathcal{P}$): conjunto finito de **produções** (ou regras de derivação).
- $S$: símbolo não terminal **inicial**.

**Interpretação das produções:**
- Do lado esquerdo aparece **somente uma variável** ($A \in V$).
- Do lado direito ($\alpha \in (V \cup T)^*$) podem aparecer quaisquer combinações de variáveis e símbolos terminais, inclusive a cadeia vazia $\lambda$ (ou $\epsilon$).
- A linguagem gerada (ou definida) pela gramática $\mathcal{G}$ é denotada por $\mathcal{L}(\mathcal{G})$.

**Convenções de notação:**
- **Variáveis:** letras latinas maiúsculas do início do alfabeto ($A, B, C, \dots$, além de $S$).
- **Terminais:** letras latinas minúsculas do início do alfabeto, dígitos e símbolos especiais ($a, b, c, \dots, 0, 1, 2, \dots, *, +, \dots$).
- **Formas sentenciais:** letras gregas minúsculas do início do alfabeto ($\alpha, \beta, \gamma, \dots$).
- **Cadeias (palavras):** letras latinas minúsculas do final do alfabeto ($w, x, y, z, \dots$).

---

### 1.2 Exemplos de GLCs e Linguagens Geradas

#### Exemplo 1: $a^n b^m$ ($n, m \ge 1$)
Seja $\mathcal{G} = (\mathcal{V}, \mathcal{T}, \mathcal{P}, S)$ com:
- $\mathcal{V} = \{S, A, B\}$
- $\mathcal{T} = \{a, b\}$
- $\mathcal{P} = \{S \to AB;\ A \to a \mid aA;\ B \to b \mid bB\}$

**Derivações de exemplo:**
- **$w = ab$:**
  1. $S \to AB$ ($\alpha = AB$)
  2. $A \to a$ ($\alpha = aB$)
  3. $B \to b$ ($\alpha = ab$)
- **$w = aabb$:**
  1. $S \to AB$
  2. $A \to aA$ ($\alpha = aAB$)
  3. $B \to bB$ ($\alpha = aAbB$)
  4. $A \to a$ ($\alpha = aabB$)
  5. $B \to b$ ($\alpha = aabb$)
- **$w = aaab$:**
  1. $S \to AB$
  2. $A \to aA$ ($\alpha = aAB$)
  3. $A \to aA$ ($\alpha = aaAB$)
  4. $A \to a$ ($\alpha = aaaB$)
  5. $B \to b$ ($\alpha = aaab$)

Outras cadeias possíveis: `abbb`, `abbbbbbbbb`, `aaabbb`, `aaaaaabb`, `aaaaaabbb`.

**Propriedades observadas:**
- Não gera a cadeia vazia ($\epsilon$ ou $\lambda$).
- Sempre gera $a$'s à esquerda e $b$'s à direita.
- Quantidade mínima de $a$'s é $1$ e de $b$'s é $1$, sem relação entre as quantidades.

$$\mathcal{L}(\mathcal{G}) = \{w \in \{a, b\}^* \mid w = a^n b^m;\ n, m \in \mathbb{N}^*\}$$

#### Exemplo 2: $L_1 = \{a^n b^n \mid n \ge 0\}$
- $G_1 = (\{S\}, \{a, b\}, S, P)$ com $P = \{S \to aSb,\ S \to \lambda\}$.
- Cadeias: $\{\lambda, ab, aabb, aaabbb, \dots\}$.

#### Exemplo 3: $L_2 = \{w w^R \mid w \in \{a, b\}^*\}$ (palíndromos de comprimento par)
- $G_2 = (\{S\}, \{a, b\}, S, P)$ com $P = \{S \to aSa,\ S \to bSb,\ S \to \lambda\}$.
- Cadeias: $\{\lambda, aa, bb, abba, aabbaa, aabbbbaa, \dots\}$.

#### Exemplo 4: $L_3$ — Expressões aritméticas com parênteses balanceados
- $G_3 = (\{S\}, \{+, *, (, ), a\}, S, P)$ com $P = \{S \to S + S,\ S \to S * S,\ S \to (S),\ S \to a\}$.
- Cadeias: $\{a,\ a+a,\ a*a,\ (a+a),\ (a*a),\ (a+a)*a,\ \dots\}$.

---

### 1.3 Exercícios e Resolução (Parte 1)

1. **Exercício 1:** Seja $\mathcal{G} = (\{S\}, \{a, b\}, \mathcal{P}, S)$ com $\mathcal{P} = \{S \to aSbb \mid aab\}$. Qual é a linguagem que $\mathcal{G}$ é capaz de gerar?
   - *Observação:* Cada aplicação de $S \to aSbb$ adiciona um $a$ à esquerda e dois $b$'s à direita; a base $S \to aab$ encerra com $aab$. Assim, $\mathcal{L}(\mathcal{G}) = \{a^{n+1} b^{2n-1} \mid n \ge 1\} = \{a^k b^{2k-3} \mid k \ge 2\}$ (ex.: $aab$, $aaabbb$, $aaaabbbbb$).

2. **Exercício 2:** Seja a linguagem $\mathcal{L} = \{a^n b^{2n} \mid n \in \mathbb{N}^*\}$. Qual é a gramática $\mathcal{G}$ que é capaz de gerar $\mathcal{L}$?
   - **Resolução dos slides:** $\mathcal{G} = (\mathcal{V}, \mathcal{T}, \mathcal{P}, S)$ com $\mathcal{V} = \{S\}$, $\mathcal{T} = \{a, b\}$ e $\mathcal{P} = \{S \to aSbb \mid abb\}$.

---

### 1.4 Árvore de Derivação (Árvore Sintática)

#### Derivação à Esquerda vs. Derivação à Direita
Seja $G = (V, T, S, P)$:
- **Derivação à Esquerda:** em cada passo, a variável $A \in V$ **mais à esquerda** na forma sentencial é substituída.
- **Derivação à Direita:** em cada passo, a variável $A \in V$ **mais à direita** na forma sentencial é substituída.

**Exemplo ($L = \{a^n b^m \mid n \ne m\}$):**
$G = (\{S, T, A, B\}, \{a, b\}, S, P)$ com:
$$S \to AT \mid TB, \quad T \to aTb \mid \lambda, \quad A \to aA \mid a, \quad B \to bB \mid b$$

Duas derivações para `aaab`:
- **Derivação 01 (à esquerda):** $S \to \mathbf{A}T \to a\mathbf{A}T \to aa\mathbf{T} \to aaa\mathbf{T}b \to aaab$
  *(Nota: no slide original aparece `S -> AT -> aAT -> aaT -> aaaTb -> aaab`, onde em `aAT -> aaT` aplicou-se $A \to a$ e depois $T \to aTb$.)*
- **Derivação 02 (à direita):** $S \to A\mathbf{T} \to Aa\mathbf{T}b \to Aab \to a\mathbf{A}ab \to aaab$

Como existem duas derivações distintas (e árvores diferentes possíveis para a mesma cadeia dependendo das escolhas), a gramática é **ambígua**.

#### Definição Formal de Árvore de Derivação
Para uma GLC $G = (V, T, S, P)$, uma **Árvore de Derivação** satisfaz:
1. **Raiz:** é o símbolo inicial $S$.
2. **Vértices interiores:** são obrigatoriamente **variáveis** ($A \in V$). Se $A$ é um vértice interior e $X_1, X_2, \dots, X_n$ são seus filhos ordenados da esquerda para a direita, então $A \to X_1 X_2 \dots X_n$ é uma produção de $G$.
3. **Vértices folha:** são **símbolos terminais** ou o símbolo vazio $\lambda$. Se a folha é $\lambda$, ela é o **único filho** do seu pai ($A \to \lambda$).

#### Exemplos de Árvores de Derivação dos Slides

**Cadeia `aabb` em $G_1$ ($S \to aSb \mid \lambda$):**

```mermaid
flowchart TD
    S0["S"] --> a1["a"]
    S0 --> S1["S"]
    S0 --> b1["b"]
    S1 --> a2["a"]
    S1 --> S2["S"]
    S1 --> b2["b"]
    S2 --> lam["λ"]
```

**Cadeia `a+a*a` em $G_2$ ($S \to S+S \mid S*S \mid (S) \mid a$):**

```mermaid
flowchart TD
    S0["S"] --> S1["S"]
    S0 --> plus["+"]
    S0 --> S2["S"]
    S1 --> a1["a"]
    S2 --> S3["S"]
    S2 --> mult["*"]
    S2 --> S4["S"]
    S3 --> a2["a"]
    S4 --> a3["a"]
```

---

## 2. `gramatica_livre_de_contexto_2.pdf` (Parte 2: Ambiguidade e Simplificação)

### 2.1 Ambiguidade

#### Definições Formais
- **Gramática Ambígua:** uma GLC é ambígua se existe pelo menos uma cadeia $w \in L(G)$ que possua **duas ou mais derivações à esquerda** (ou à direita) distintas, ou equivalentemente, **duas ou mais árvores de derivação** distintas. Uma cadeia com múltiplas árvores sintáticas tem múltiplos significados possíveis.
- **Linguagem Não Ambígua:** uma linguagem $L$ é não ambígua se **existir pelo menos uma** GLC não ambígua que a defina.
- **Linguagem Inerentemente Ambígua:** uma linguagem $L$ é inerentemente ambígua se **toda** GLC que a define for ambígua.

#### Exemplo 1: Ambiguidade em Expressões Aritméticas
Com $G_1 = (\{S\}, \{+, *, (, ), a\}, S, P_1)$ e $P_1 = \{S \to S+S \mid S*S \mid (S) \mid a\}$, a cadeia `a+a*a` possui duas derivações e duas árvores distintas:
1. $S \to S + S \to a + S \to a + S * S \to a + a * S \to a + a * a$ (agrupa $a + (a * a)$)
2. $S \to S * S \to S + S * S \to a + S * S \to a + a * S \to a + a * a$ (agrupa $(a + a) * a$)

```mermaid
flowchart TD
    subgraph Arvore1["Árvore 1: a + (a * a)"]
        A_S0["S"] --> A_S1["S"]
        A_S0 --> A_p["+"]
        A_S0 --> A_S2["S"]
        A_S1 --> A_a1["a"]
        A_S2 --> A_S3["S"]
        A_S2 --> A_m["*"]
        A_S2 --> A_S4["S"]
        A_S3 --> A_a2["a"]
        A_S4 --> A_a3["a"]
    end

    subgraph Arvore2["Árvore 2: (a + a) * a"]
        B_S0["S"] --> B_S1["S"]
        B_S0 --> B_m["*"]
        B_S0 --> B_S2["S"]
        B_S1 --> B_S3["S"]
        B_S1 --> B_p["+"]
        B_S1 --> B_S4["S"]
        B_S3 --> B_a1["a"]
        B_S4 --> B_a2["a"]
        B_S2 --> B_a3["a"]
    end
```

#### Exemplo 2: Linguagem Inerentemente Ambígua
$$L = L_1 \cup L_2 = \{a^n b^n c^m \mid n, m \ge 0\} \cup \{a^n b^m c^m \mid n, m \ge 0\}$$
- $L_1$ é gerada por $G_1$ com $P_1 = \{S_1 \to S_1 c \mid A,\ A \to aAb \mid \lambda\}$.
- $L_2$ é gerada por $G_2$ com $P_2 = \{S_2 \to a S_2 \mid B,\ B \to bBc \mid \lambda\}$.
- $L$ é gerada por $G = (\{S_1, A, S_2, B, S\}, \{a, b, c\}, S, P)$ com $P = P_1 \cup P_2 \cup \{S \to S_1 \mid S_2\}$.
- A gramática $G$ é ambígua porque qualquer cadeia da forma $a^n b^n c^n$ (interseção $L_1 \cap L_2$) possui duas derivações distintas: uma a partir de $S_1$ e outra a partir de $S_2$. Não existe GLC não ambígua para $L$.
*(Nota: no slide original há um erro tipográfico no expoente da definição de $L$ no topo do slide, mas as gramáticas $G_1$ e $G_2$ apresentadas logo abaixo definem exatamente $\{a^n b^n c^m\} \cup \{a^n b^m c^m\}$.)*

#### Exemplo 3: Mesma Linguagem, Gramáticas Ambíguas vs. Não Ambígua
Para a linguagem de somas de `a`:
- $G_1$: $P_1 = \{S \to a \mid S + S\}$ $\implies$ **Ambígua** (para `a+a`, há derivação à direita $S \to S+S \to S+a \to a+a$ e à esquerda $S \to S+S \to a+S \to a+a$ — e para `a+a+a` há duas árvores).
- $G_2$: $P_2 = \{S \to a \mid a + S\}$ $\implies$ **Não ambígua** (para `a+a`, única derivação: $S \to a + S \to a + a$).
- $G_3$: $P_3 = \{S \to a \mid a + a \mid S + S\}$ $\implies$ **Ambígua** (para `a+a`: $S \to a+a$, além das derivações via $S \to S+S$).

Conclusão: $L = L(G_1) = L(G_2) = L(G_3)$ é uma **linguagem não ambígua**, pois existe $G_2$ não ambígua.

#### Exemplo 4: Gramática Não Ambígua $G_4$ para Expressões Aritméticas
Para resolver a ambiguidade de expressões com `+`, `x` e parênteses, impõe-se precedência e associatividade por camadas de variáveis:
- $V = \{\langle\text{EXPR}\rangle, \langle\text{TERM}\rangle, \langle\text{FACTOR}\rangle\}$
- $T = \{a, +, \times, (, )\}$
- $P$:
  - $\langle\text{EXPR}\rangle \to \langle\text{EXPR}\rangle + \langle\text{TERM}\rangle \mid \langle\text{TERM}\rangle$
  - $\langle\text{TERM}\rangle \to \langle\text{TERM}\rangle \times \langle\text{FACTOR}\rangle \mid \langle\text{FACTOR}\rangle$
  - $\langle\text{FACTOR}\rangle \to (\langle\text{EXPR}\rangle) \mid a$

**Derivação mais à esquerda** da cadeia `(a + a) x a` (abreviando $\langle E \rangle, \langle T \rangle, \langle F \rangle$):
$$\langle E \rangle \Rightarrow \langle T \rangle \Rightarrow \langle T \rangle \times \langle F \rangle \Rightarrow \langle F \rangle \times \langle F \rangle \Rightarrow (\langle E \rangle) \times \langle F \rangle$$
$$\Rightarrow (\langle E \rangle + \langle T \rangle) \times \langle F \rangle \Rightarrow (\langle T \rangle + \langle T \rangle) \times \langle F \rangle \Rightarrow (\langle F \rangle + \langle T \rangle) \times \langle F \rangle$$
$$\Rightarrow (a + \langle T \rangle) \times \langle F \rangle \Rightarrow (a + \langle F \rangle) \times \langle F \rangle \Rightarrow (a + a) \times \langle F \rangle \Rightarrow (a + a) \times a$$

---

### 2.2 Simplificação de Gramáticas Livres de Contexto

Uma **Gramática Simplificada** é uma GLC que não apresenta símbolos desnecessários (inúteis), produções vazias ($A \to \lambda$, exceto possivelmente $S \to \lambda$), nem produções unitárias ($A \to B$).

**Sequência obrigatória de simplificações:**

```mermaid
flowchart LR
    E1["1. Retirada de produções vazias (A → λ)"] --> E2["2. Retirada de produções unitárias (A → B)"] --> E3["3. Retirada de símbolos não usados (improdutivos e inatingíveis)"]
```

#### Etapa 1 da Simplificação: Retirada de Produções Vazias ($A \to \lambda$)
1. **Construção de $V_\lambda$** (variáveis anuláveis, que derivam $\lambda$):
   - Inicialize $V_\lambda = \{A \mid A \to \lambda \in P\}$.
   - Repita: $V_\lambda = V_\lambda \cup \{X \mid X \to X_1 \dots X_n \in P \text{ tal que } X_1, \dots, X_n \in V_\lambda\}$ até que $|V_\lambda|$ não aumente.
2. **Construção de $P_1$** (produções sem $\lambda$):
   - Inicialize $P_1 = \{A \to \alpha \in P \mid \alpha \neq \lambda\}$.
   - Repita: para toda produção $A \to \alpha \in P_1$ (ou $P$) e $X \in V_\lambda$ tal que $\alpha = \alpha_1 X \alpha_2$ e $\alpha_1 \alpha_2 \neq \lambda$, faça $P_1 = P_1 \cup \{A \to \alpha_1 \alpha_2\}$, até que $|P_1|$ não aumente.
3. **Inclusão de $\lambda$ no símbolo inicial (se necessário):**
   - Se $\lambda \in L(G)$ (isto é, $S \in V_\lambda$), então $P_2 = P_1 \cup \{S \to \lambda\}$.

#### Etapa 2 da Simplificação: Retirada de Produções Unitárias ($A \to B$)
1. **Fecho de cada variável:**
   - Para toda variável $A \in V$: $\text{fecho-}A = \{B \mid A \neq B \text{ e } A \Rightarrow^+ B \text{ usando exclusivamente produções da forma } X \to Y\}$.
2. **Exclusão das produções unitárias:**
   - Inicialize $P_1 = \{A \to \alpha \in P \mid \alpha \notin V\}$.
   - Para toda $A \in V$ e $B \in \text{fecho-}A$: se $B \to \alpha \in P$ e $\alpha \notin V$, então $P_1 = P_1 \cup \{A \to \alpha\}$.

#### Etapa 3 da Simplificação: Retirada de Símbolos Não Usados (Inúteis)
Deve ser feita **nesta ordem**: primeiro variáveis que geram terminais, depois símbolos atingíveis a partir de $S$.
1. **Subetapa 3.1 — Símbolos Produtivos ($V_1$):** garante que toda variável gera alguma cadeia de terminais.
   - $V_1 = \emptyset$
   - Repita: $V_1 = V_1 \cup \{A \mid A \to \alpha \in P \text{ e } \alpha \in (T \cup V_1)^*\}$ até $|V_1|$ não se alterar.
   - $P_1$ mantém apenas produções cujas variáveis estão em $V_1$.
2. **Subetapa 3.2 — Símbolos Atingíveis ($V_2, T_2$):** garante que todo símbolo é atingível a partir de $S$.
   - $T_2 = \emptyset$, $V_2 = \{S\}$
   - Repita:
     - $V_2 = V_2 \cup \{A \mid X \to \alpha A \beta \in P_1,\ X \in V_2\}$
     - $T_2 = T_2 \cup \{a \mid X \to \alpha a \beta \in P_1,\ X \in V_2\}$
   - Até que $|V_2|$ e $|T_2|$ não aumentem.
   - $P_2$ mantém apenas produções de $P_1$ cujos símbolos pertencem a $V_2 \cup T_2$.

#### Exemplo Completo de Simplificação (dos slides)
Gramática inicial:
$$G = (\{S, X, Y\}, \{a, b\}, P, S), \quad P = \{S \to aXa \mid bXb \mid \lambda,\ X \to a \mid b \mid Y,\ Y \to ab \mid \lambda\}$$

1. **Retirada de Produções Vazias:**
   - $V_\lambda$: inicialmente $\{S, Y\}$; 1ª iteração adiciona $X$ (pois $X \to Y$ e $Y \in V_\lambda$) $\implies V_\lambda = \{S, X, Y\}$.
   - $P_1$: remove $\lambda$, e como $X \in V_\lambda$, de $S \to aXa \mid bXb$ gera $S \to aa \mid bb$.
   - Como $S \in V_\lambda$, reinclui $S \to \lambda$:
     $$P_2 = \{S \to aXa \mid bXb \mid aa \mid bb \mid \lambda,\ X \to a \mid b \mid Y,\ Y \to ab\}$$
2. **Retirada de Produções Unitárias:**
   - $\text{fecho-}S = \emptyset$, $\text{fecho-}X = \{Y\}$, $\text{fecho-}Y = \emptyset$.
   - Remove $X \to Y$ e copia produções não unitárias de $Y$ ($Y \to ab$) para $X$:
     $$P_1 = \{S \to aXa \mid bXb \mid aa \mid bb \mid \lambda,\ X \to a \mid b \mid ab,\ Y \to ab\}$$
3. **Retirada de Símbolos Não Usados:**
   - Produtivos ($V_1$): $S \to aa \mid bb$, $X \to a \mid b \mid ab$, $Y \to ab$ $\implies V_1 = \{S, X, Y\}$.
   - Atingíveis ($V_2, T_2$): a partir de $S$, atinge $X$ (via $S \to aXa$) e $a, b$; $Y$ **não é atingível** ($Y \notin V_2$).
   - Resultado final: $V_2 = \{S, X\}$, $T_2 = \{a, b\}$,
     $$P_2 = \{S \to aXa \mid bXb \mid aa \mid bb \mid \lambda,\ X \to a \mid b \mid ab\}$$

---

## 3. `gramatica_livre_de_contexto_3.pdf` (Parte 3: Forma Normal de Chomsky)

### 3.1 Formas Normais — Conceito Geral
Formas normais estabelecem restrições rígidas na forma das produções **sem reduzir o poder de geração** das GLCs. São usadas no desenvolvimento de algoritmos reconhecedores de linguagem (como CYK) e na prova de teoremas.

### 3.2 Definição Formal da Forma Normal de Chomsky (FNC)
Uma GLC $G = (V, T, P, S)$ está na **Forma Normal de Chomsky (FNC)** se todas as suas produções são da forma:

$$A \to BC \quad \text{ou} \quad A \to a \quad (\text{ou } S \to \lambda, \text{ se } \lambda \in L(G))$$

onde $A, B, C \in V$ (sendo $B, C$ variáveis; em versões estritas, $B, C \neq S$ se $S \to \lambda$ existir) e $a \in T$.

### 3.3 Algoritmo de Transformação GLC $\to$ FNC (3 Etapas)
1. **Etapa 1 (Simplificação):** Eliminar produções vazias ($A \to \lambda$), eliminar produções unitárias ($A \to B$) e eliminar símbolos inúteis.
2. **Etapa 2 (Terminais em produções de comprimento $\ge 2$):** Garantir que o lado direito de qualquer produção de comprimento $\ge 2$ seja composto exclusivamente por variáveis. Para cada terminal $a$ que aparece em uma produção de tamanho $\ge 2$, cria-se uma variável intermediária $T_a \to a$ e substitui-se $a$ por $T_a$.
   - *Exemplo:* $A \to aB$ torna-se $A \to TB,\ T \to a$.
3. **Etapa 3 (Binarização de lados direitos com comprimento $> 2$):** Garantir que o lado direito de produções de comprimento $> 1$ tenha **exatamente duas variáveis**, introduzindo novas variáveis em cascata.
   - *Exemplo:* $A \to BCD$ torna-se $A \to BF,\ F \to CD$.

---

### 3.4 Exemplos Resolvidos de FNC (dos slides)

#### Exemplo 1 (Expressões com colchetes)
$$G = (\{E\}, \{+, *, [, ], x\}, P, E), \quad P = \{E \to E+E \mid E*E \mid [E] \mid x\}$$
- **Etapa 1:** Não há produções vazias, unitárias ou símbolos inúteis.
- **Etapa 2:**
  - $E \to E+E \implies E \to EME$, com $M \to +$
  - $E \to E*E \implies E \to EVE$, com $V \to *$
  - $E \to [E] \implies E \to C^1 E C^2$, com $C^1 \to [$ e $C^2 \to ]$
  - $E \to x$ (mantém)
- **Etapa 3:**
  - $E \to ED^1 \mid ED^2 \mid C^1 D^3 \mid x$
  - $D^1 \to ME$, $D^2 \to VE$, $D^3 \to EC^2$
- **Gramática Resultante:**
  $$G = (\{E, M, V, C^1, C^2, D^1, D^2, D^3\}, \{+, *, [, ], x\}, P, E)$$

#### Exemplo 2
$$G = (\{S, A, B, C\}, \{a, b, c\}, P, S), \quad P = \{S \to AB \mid SAB,\ A \to aA \mid C,\ B \to bB \mid b,\ C \to cC \mid \lambda\}$$
- **Etapa 1:**
  - *Vazias:* $V_\lambda = \{A, C\} \implies P_2 = \{S \to AB \mid SCB \mid SB \mid B,\ A \to aA \mid C \mid a,\ B \to bB \mid b,\ C \to cC \mid c\}$. *(Nota: no slide original escreveu-se $SCB$ no lugar de $SAB$ na transcrição de $P_2$, mantendo-se a ideia de remover $A$ de $SAB$ gerando $SB$ e remover $A$ de $AB$ gerando $B$.)*
  - *Unitárias:* $\text{fecho-}S = \{B\}$, $\text{fecho-}A = \{C\}$, $\text{fecho-}B = \emptyset$, $\text{fecho-}C = \emptyset$.
    $$P_3 = \{S \to AB \mid SCB \mid SB \mid bB \mid b,\ A \to aA \mid a \mid cC \mid c,\ B \to bB \mid b,\ C \to cC \mid c\}$$
  - *Símbolos inúteis:* Não existem.
- **Etapa 2:** Cria $C_a \to a$, $C_b \to b$, $C_c \to c$ e substitui em produções de tamanho $\ge 2$:
  - $S \to AB \mid SCB \mid SB \mid C_b B \mid b$
  - $A \to C_a A \mid a \mid C_c C \mid c$
  - $B \to C_b B \mid b$
  - $C \to C_c C \mid c$
- **Etapa 3:** Quebra $S \to SCB$ em $S \to SD_1$ e $D_1 \to CB$.

#### Exemplo 3
$$G = (\{S, A, B\}, \{a, b\}, P, S), \quad P = \{S \to A \mid ABA,\ A \to aA \mid a,\ B \to bB \mid b\}$$
- **Etapa 1 ($P_1$):** Remove unitária $S \to A$: $S \to aA \mid a \mid ABA$ *(no slide $P_1$ aparece $AB$ por lapso tipográfico, mas $P_2$ corrige para $ABA$)*.
- **Etapa 2 ($P_2$):** Cria $A_a \to a$ e $A_b \to b$:
  - $S \to A_a A \mid a \mid ABA$, $A \to A_a A \mid a$, $B \to A_b B \mid b$.
- **Etapa 3 ($P_3$):** Quebra $S \to ABA$ em $S \to AB'$ e $B' \to BA$.

### 3.5 Exercícios Propostos de FNC (Parte 3)
Admitindo as produções abaixo, explicite a GLC e converta para a FNC:
1. $S \to aAd \mid A;\quad A \to Bc \mid \lambda;\quad B \to Ac \mid a$
2. $S \to A \mid B \mid ABS;\quad A \to aA \mid \lambda;\quad B \to aBAb \mid \lambda$
3. $S \to AB \mid CSB;\quad A \to aB \mid C;\quad B \to bbB \mid b$
4. $S \to A \mid ABa \mid AbA;\quad A \to Aa \mid \lambda;\quad B \to Bb \mid BC;\quad C \to CB \mid CA \mid bB$
5. $S \to AB \mid BCS;\quad A \to aA \mid C;\quad B \to bbB \mid b;\quad C \to cC \mid \lambda$
6. $S \to aAd \mid A \mid \lambda;\quad A \to Bc \mid c;\quad B \to Ac \mid SS$

*(Nota: o slide 13 também propõe implementar em linguagem de programação um algoritmo de transformação GLC $\to$ FNC para uma das questões 1 a 6.)*

---

## 4. `gramatica_livre_de_contexto_Geral.pdf` (Consolidado + Forma Normal de Greibach)

O arquivo `gramatica_livre_de_contexto_Geral.pdf` reúne os slides das Partes 1, 2 e 3 (páginas 1–41) e acrescenta **exclusivamente** o conteúdo de **Forma Normal de Greibach (FNG)** nas páginas 42–56.

### 4.1 Definição Formal da Forma Normal de Greibach (FNG)

Uma GLC $G = (V, \Sigma, P, S)$ está na **Forma Normal de Greibach (FNG)** se todas as suas produções são da forma:

$$A \to a\alpha$$

onde $a \in \Sigma$ (um símbolo terminal) e $\alpha \in V^*$ (uma palavra formada apenas por variáveis, possivelmente vazia). É permitida a produção $S \to \lambda$ caso $\lambda \in L(G)$ (com $S$ não ocorrendo do lado direito).

**Propriedades principais:**
- Assim como na FNC, toda GLC pode ser convertida para a FNG.
- Toda produção consome/gera **pelo menos um terminal** no início. Para $|w| = n > 0$, a gramática produz $w$ em **no máximo $n$ passos** (exatamente $n$ passos se $\alpha \in V^*$).
- **Evita a ocorrência de recursão à esquerda** (fundamental para analisadores sintáticos descendentes / top-down).

---

### 4.2 Algoritmo de Transformação para FNG

De forma geral, assume-se a gramática simplificada (e opcionalmente na FNC para facilitar a redução). Os passos são:

1. **Passo I — Simplificação:** eliminar produções vazias, produções unitárias e símbolos inúteis.
2. **Passo II — Renomeação de Variáveis:** ordenar e renomear as variáveis como $A_1, A_2, \dots, A_n$ (com $A_1 = S$).
3. **Passo III — Garantir $A_r \to A_s \alpha$ com $r < s$ e eliminar recursão à esquerda:**
   - Para produções da forma $A_r \to A_s \alpha$ onde $s < r$: substituir $A_s$ pelo lado direito das produções de $A_s$ (incluindo $A_r \to \beta \alpha$ para cada $A_s \to \beta$).
   - Para recursão à esquerda direta ($A_r \to A_r \alpha_1 \mid \dots \mid \beta_1 \mid \dots$): criar nova variável auxiliar $B_r$ (ou $B$) e reescrever:
     - $A_r \to \beta_i \mid \beta_i B_r$
     - $B_r \to \alpha_j \mid \alpha_j B_r$
4. **Passo IV — Inserir terminal no início:**
   - De trás para frente ($A_n, A_{n-1}, \dots, A_1$) e nas variáveis auxiliares $B_i$, substituir toda variável inicial $A_s$ pelo lado direito de suas produções (que já começam por terminal), até que **todas** as produções comecem com um símbolo terminal.

---

### 4.3 Exemplo Didático de Transformação para FNG (págs. 43–45)

**Gramática original:** $S \to AA \mid a$, $A \to SS \mid b$
1. **Renomeação ($S = A_1$, $A = A_2$):**
   - $A_1 \to A_2 A_2 \mid a$
   - $A_2 \to A_1 A_1 \mid b$
2. **Eliminar $A_2 \to A_1 A_1$ (pois $1 < 2$):**
   Substituindo $A_1$ por $A_2 A_2 \mid a$:
   - $A_2 \to A_2 A_2 A_1 \mid a A_1 \mid b$
3. **Eliminar recursão à esquerda em $A_2$:**
   - $A_1 \to A_2 A_2 \mid a$
   - $A_2 \to a A_1 \mid b \mid a A_1 B \mid b B$
   - $B \to A_2 A_1 \mid A_2 A_1 B$
4. **Inserir terminal no início (substituindo $A_2$ em $A_1$ e em $B$):**
   - $A_1 \to a A_1 A_2 \mid b A_2 \mid a A_1 B A_2 \mid b B A_2 \mid a$
   - $A_2 \to a A_1 \mid b \mid a A_1 B \mid b B$
   - $B \to a A_1 A_1 \mid b A_1 \mid a A_1 B A_1 \mid b B A_1 \mid a A_1 A_1 B \mid b A_1 B \mid a A_1 B A_1 B \mid b B A_1 B$

---

### 4.4 Exercícios e Resoluções Completas de FNG (págs. 46–56)

#### Item a)
**Original:** $S \to AB \mid SCB,\ A \to aA \mid C,\ B \to bB \mid b,\ C \to cC \mid \lambda$
- **Simplificação:** $V_\lambda = \{A, C\}$; após eliminar vazias e unitárias ($\text{fecho-}S=\{B\}$, $\text{fecho-}A=\{C\}$):
  $S \to AB \mid SCB \mid SB \mid bB \mid b$, $A \to aA \mid a \mid cC \mid c$, $B \to bB \mid b$, $C \to cC \mid c$.
- **Renomeação ($S=A_1, A=A_2, B=A_3, C=A_4$)** e eliminação de recursão à esquerda em $A_1$ (via $B_1$):
  - $A_1 \to A_2 A_3 \mid b A_3 \mid b \mid A_2 A_3 B_1 \mid b A_3 B_1 \mid b B_1$
  - $A_2 \to a A_2 \mid a \mid c A_4 \mid c$
  - $A_3 \to b A_3 \mid b$
  - $A_4 \to c A_4 \mid c$
  - $B_1 \to A_4 A_3 \mid A_4 A_3 B_1 \mid A_3 \mid A_3 B_1$
- **Etapa 4 (FNG final):**
  - $A_1 \to a A_2 A_3 \mid a A_3 \mid c A_4 A_3 \mid c A_3 \mid b A_3 \mid b \mid a A_2 A_3 B_1 \mid a A_3 B_1 \mid c A_4 A_3 B_1 \mid c A_3 B_1 \mid b A_3 B_1 \mid b B_1$
  - $A_2 \to a A_2 \mid a \mid c A_4 \mid c$
  - $A_3 \to b A_3 \mid b$
  - $A_4 \to c A_4 \mid c$
  - $B_1 \to c A_4 A_3 \mid c A_3 \mid c A_4 A_3 B_1 \mid c A_3 B_1 \mid b A_3 \mid b \mid b A_3 B_1 \mid b B_1$

#### Item b)
**Original:** $S \to aAd \mid A,\ A \to Bc \mid \lambda,\ B \to Ac \mid a$
- **Simplificação:** $V_\lambda = \{S, A\}$; após vazias e unitárias ($\text{fecho-}S=\{A\}$):
  $S \to aAd \mid ad \mid Bc \mid \lambda$, $A \to Bc$, $B \to Ac \mid a \mid c$.
- **Renomeação ($S=A_1, A=A_2, B=A_3$):**
  $A_1 \to a A_2 d \mid ad \mid A_3 c$, $A_2 \to A_3 c$, $A_3 \to A_2 c \mid a \mid c$.
- **Eliminação de $A_3 \to A_2 c$ e recursão à esquerda em $A_3$ (via $B_3$):**
  $A_3 \to a \mid c \mid a B_3 \mid c B_3$, $B_3 \to cc \mid cc B_3$.
- **Etapa 4 (FNG final):**
  - $A_1 \to a A_2 d \mid ad \mid ac \mid cc \mid a B_3 c \mid c B_3 c$ *(+ $A_1 \to \lambda$ se mantida)*
  - $A_2 \to ac \mid cc \mid a B_3 c \mid c B_3 c$
  - $A_3 \to a \mid c \mid a B_3 \mid c B_3$
  - $B_3 \to cc \mid cc B_3$

#### Item c)
**Original:** $S \to A \mid B \mid ABS,\ A \to aA \mid \lambda,\ B \to aBAb \mid \lambda$
- **Simplificação:** $V_\lambda = \{S, A, B\}$; após vazias e unitárias:
  $S \to ABS \mid BS \mid AS \mid AB \mid aA \mid a \mid aBAb \mid aAb \mid aBb \mid ab \mid \lambda$, $A \to aA \mid a$, $B \to aBAb \mid aAb \mid aBb \mid ab$.
- **Renomeação ($S=A_1, A=A_2, B=A_3$)** — Etapas 2 e 3 desnecessárias.
- **Etapa 4 (FNG final):**
  - $A_1 \to a A_2 A_3 A_1 \mid a A_3 A_1 \mid a A_3 A_2 b A_1 \mid a A_2 b A_1 \mid a A_3 b A_1 \mid ab A_1 \mid a A_2 A_1 \mid a A_1 \mid a A_2 A_3 \mid a A_3 \mid a A_2 \mid a \mid a A_3 A_2 b \mid a A_2 b \mid a A_3 b \mid ab$ *(+ $\lambda$)*
  - $A_2 \to a A_2 \mid a$
  - $A_3 \to a A_3 A_2 b \mid a A_2 b \mid a A_3 b \mid ab$

#### Item d)
**Original:** $S \to AB \mid CSB,\ A \to aB \mid C,\ B \to bbB \mid b$
- **Simplificação:** Não há produções vazias ($V_\lambda = \emptyset$). $\text{fecho-}A = \{C\}$. Símbolo improdutivo: $C$ (não gera terminais). Eliminando regras com $C$:
  $S \to AB$, $A \to aB$, $B \to bbB \mid b$.
- **Etapa 4 (FNG final, $S=A_1, A=A_2, B=A_3$):**
  - $A_1 \to a A_3 A_3$
  - $A_2 \to a A_3$
  - $A_3 \to bb A_3 \mid b$

#### Item e)
**Original:** $S \to A \mid ABa \mid AbA,\ A \to Aa \mid \lambda,\ B \to Bb \mid BC,\ C \to CB \mid CA \mid bB$
- **Simplificação:** $V_\lambda = \{S, A\}$. Símbolos improdutivos: $B$ e $C$. Eliminando regras com $B$ e $C$:
  $S \to AbA \mid bA \mid Ab \mid b \mid Aa \mid a \mid \lambda$, $A \to Aa \mid a$.
- **Renomeação ($S=A_1, A=A_2$)** e eliminação de recursão à esquerda em $A_2$ (via $B_2$):
  - $A_1 \to ab A_2 \mid a B_2 b A_2 \mid b A_2 \mid ab \mid a B_2 b \mid b \mid aa \mid a B_2 a \mid a$ *(+ $\lambda$)*
  - $A_2 \to a \mid a B_2$
  - $B_2 \to a \mid a B_2$

#### Item f)
**Original:** $S \to AB \mid BCS,\ A \to aA \mid C,\ B \to bbB \mid b,\ C \to cC \mid \lambda$
- **Simplificação:** $V_\lambda = \{A, C\}$; após vazias e unitárias ($\text{fecho-}S=\{B\}$, $\text{fecho-}A=\{C\}$):
  $S \to AB \mid BCS \mid BS \mid bbB \mid b$, $A \to aA \mid a \mid cC \mid c$, $B \to bbB \mid b$, $C \to cC \mid c$.
- **Renomeação ($S=A_1, A=A_2, B=A_3, C=A_4$)** — Etapas 2 e 3 desnecessárias.
- **Etapa 4 (FNG final):**
  - $A_1 \to a A_2 A_3 \mid a A_3 \mid c A_4 A_3 \mid c A_3 \mid bb A_3 A_4 A_1 \mid b A_4 A_1 \mid bb A_3 A_1 \mid b A_1 \mid bb A_3 \mid b$
  - $A_2 \to a A_2 \mid a \mid c A_4 \mid c$
  - $A_3 \to bb A_3 \mid b$
  - $A_4 \to c A_4 \mid c$

---

## 5. Pontos-Chave para Prova e Estudo

| Tópico | Regra / Dica Essencial |
| :--- | :--- |
| **GLC** | Lado esquerdo tem **sempre 1 única variável** ($A \in V$). |
| **Ambiguidade** | Basta existir **uma** cadeia com $\ge 2$ árvores de derivação (ou $\ge 2$ derivações à esquerda). |
| **Ordem da Simplificação** | 1º Vazias ($A \to \lambda$) $\to$ 2º Unitárias ($A \to B$) $\to$ 3º Símbolos Inúteis (**Produtivos** primeiro, **Atingíveis** depois). |
| **FNC** | Produções apenas $A \to BC$ ou $A \to a$ (e $S \to \lambda$ se $\lambda \in L$). |
| **FNG** | Produções sempre começam com **1 terminal**: $A \to a\alpha$ ($\alpha \in V^*$). Elimina recursão à esquerda e deriva palavras de tamanho $n$ em até $n$ passos. |
