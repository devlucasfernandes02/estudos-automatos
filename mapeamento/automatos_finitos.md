# Autômatos Finitos (AFD)

> **Fonte:** `automatos_finitos.pdf` (10 páginas/slides).  
> **Escopo do material:** Introdução a Autômatos Finitos Determinísticos (AFD), diagramas de estados, processamento de cadeias, definição formal (5-tupla), linguagem reconhecida e exercícios práticos. *(Nota: este PDF não aborda AFN ou AF$\varepsilon$, tratando exclusivamente de modelos determinísticos).*

---

## 1. Conceitos Fundamentais e Diagrama de Estados

Um **Autômato Finito** é uma máquina de estados abstrata que recebe uma cadeia de entrada, processa símbolo a símbolo e produz uma de duas saídas possíveis: **aceita** ou **rejeita**.

### Elementos de um Diagrama de Estados (Exemplo $M_1$)

- **Estados:** representados por círculos (ex.: $q_1, q_2, q_3$).
- **Estado inicial:** indicado por uma seta apontando para ele "vinda do nada" (ex.: $q_1$).
- **Estado de aceitação (ou estado final):** indicado por um círculo duplo (ex.: $q_2$).
- **Transições:** setas rotuladas entre estados que indicam para qual estado a máquina vai ao ler determinado símbolo do alfabeto.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q1
    q1 --> q1 : 0
    q1 --> q2 : 1
    q2 --> q2 : 1
    q2 --> q3 : 0
    q3 --> q2 : 0, 1
```

*(Observação: no diagrama de estados, `q2` possui círculo duplo indicando estado de aceitação).*

---

## 2. Processamento de Cadeias

Quando o autômato recebe uma cadeia de entrada, a computação ocorre da seguinte forma:

1. A máquina começa no **estado inicial**.
2. Lê a cadeia da esquerda para a direita, um símbolo por vez, seguindo a transição correspondente ao símbolo lido.
3. Ao terminar a leitura de toda a cadeia:
   - Se estiver em um **estado de aceitação**, a cadeia é **aceita**.
   - Caso contrário, a cadeia é **rejeitada**.

### Exemplo de Execução: Entrada `1101` em $M_1$

1. Começa no estado inicial $q_1$.
2. Lê `1` $\rightarrow$ segue de $q_1$ para $q_2$.
3. Lê `1` $\rightarrow$ segue de $q_2$ para $q_2$.
4. Lê `0` $\rightarrow$ segue de $q_2$ para $q_3$.
5. Lê `1` $\rightarrow$ segue de $q_3$ para $q_2$.
6. **Aceita**, pois $M_1$ está no estado de aceitação $q_2$ ao final da entrada.

---

## 3. Definição Formal de um Autômato Finito

Formalmente, um autômato finito determinístico é definido por uma **5-tupla**:

$$M = (Q, \Sigma, \delta, q_0, F)$$

Onde:
1. $Q$ é um conjunto finito de **estados**.
2. $\Sigma$ é um conjunto finito chamado **alfabeto** de entrada.
3. $\delta: Q \times \Sigma \rightarrow Q$ é a **função de transição**.
4. $q_0 \in Q$ é o **estado inicial**.
5. $F \subseteq Q$ é o conjunto de **estados de aceitação** (ou finais).

### Aplicação da Definição Formal ao Autômato $M_1$

Para o autômato $M_1 = (Q, \Sigma, \delta, q_0, F)$:

- $Q = \{q_1, q_2, q_3\}$
- $\Sigma = \{0, 1\}$
- $q_0 = q_1$
- $F = \{q_2\}$
- Função de transição $\delta$:

| $\delta$ | `0` | `1` |
| :---: | :---: | :---: |
| **$q_1$** | $q_1$ | $q_2$ |
| **$q_2$** | $q_3$ | $q_2$ |
| **$q_3$** | $q_2$ | $q_2$ |

---

## 4. Linguagem Reconhecida por uma Máquina

Se $A$ é o conjunto de todas as cadeias que uma máquina $M$ aceita, dizemos que $A$ é a **linguagem reconhecida pela máquina $M$**, denotada por:

$$L(M) = A$$

### Propriedades Importantes

- Uma máquina pode **aceitar várias cadeias** (inclusive infinitas), mas **só reconhece uma única linguagem** (o conjunto de todas as cadeias aceitas).
- Se uma máquina não aceita nenhuma cadeia, ela reconhece a **linguagem vazia** ($\emptyset$).

### Linguagem de $M_1$

Para o autômato $M_1$:

$$L(M_1) = \{w \in \{0, 1\}^* \mid w \text{ contém pelo menos um } 1 \text{ e um número par de zeros segue o último } 1\}$$

*(Lembrando que $0$ é um número par, portanto cadeias terminadas em `1`, como `1` ou `11`, também são aceitas).*

---

## 5. Exercícios dos Slides (Resolvidos)

### Exercício 1 — Verificação de cadeias em $M_1$ (Slide 4)

Verifique se as cadeias abaixo são aceitas por $M_1$:

| Cadeia | Caminho de Estados | Resultado | Motivo |
| :--- | :--- | :---: | :--- |
| `100` | $q_1 \to q_2 \to q_3 \to q_2$ | **Aceita** | Contém `1` e termina com 2 zeros (par) após o último `1` |
| `0100` | $q_1 \to q_1 \to q_2 \to q_3 \to q_2$ | **Aceita** | Contém `1` e termina com 2 zeros (par) |
| `110000` | $q_1 \to q_2 \to q_2 \to q_3 \to q_2 \to q_3 \to q_2$ | **Aceita** | Contém `1` e termina com 4 zeros (par) |
| `0101000000` | $\dots \to q_2 \to (6 \text{ zeros}) \to q_2$ | **Aceita** | Termina com 6 zeros (par) após o último `1` |
| `0` | $q_1 \to q_1$ | **Rejeita** | Não contém nenhum `1` |
| `10` | $q_1 \to q_2 \to q_3$ | **Rejeita** | Termina com 1 zero (ímpar) após o último `1` |
| `101000` | $\dots \to q_2 \to q_3 \to q_2 \to q_3$ | **Rejeita** | Termina com 3 zeros (ímpar) após o último `1` |
| `1000` | $q_1 \to q_2 \to q_3 \to q_2 \to q_3$ | **Rejeita** | Termina com 3 zeros (ímpar) após o último `1` |

---

### Exercício 2 — AFD sobre $\{a, b\}$ (Slide 7)

Diagrama apresentado no slide (com transições de rejeição omitidas no desenho):
- Estados: $S_0$ (inicial), $S_1$, $S_2$, $S_3$ (aceitação).
- Transições: $S_0 \xrightarrow{b} S_1$, $S_1 \xrightarrow{a} S_2$, $S_2 \xrightarrow{b} S_1$, $S_1 \xrightarrow{b} S_3$.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> S0
    S0 --> S1 : b
    S1 --> S3 : b
    S1 --> S2 : a
    S2 --> S1 : b
```

*(Nota: no diagrama do slide, cadeias que tentam ler um símbolo sem transição definida são rejeitadas).*

| Cadeia | Caminho / Análise | Resultado |
| :--- | :--- | :---: |
| `babb` | $S_0 \xrightarrow{b} S_1 \xrightarrow{a} S_2 \xrightarrow{b} S_1 \xrightarrow{b} S_3$ | **Aceita** |
| `babababab` | $S_0 \xrightarrow{b} S_1 \xrightarrow{(ab)^4} S_1 \notin F$ | **Rejeita** |
| `bababababb` | $S_0 \xrightarrow{b} S_1 \xrightarrow{(ab)^4} S_1 \xrightarrow{b} S_3 \in F$ | **Aceita** |
| `ababababb` | Sem transição para `a` em $S_0$ | **Rejeita** |
| `babbb` | Chega em $S_3$ com `babb`, mas não há transição para o último `b` em $S_3$ | **Rejeita** |
| `baabb` | $S_0 \xrightarrow{b} S_1 \xrightarrow{a} S_2$, sem transição para `a` em $S_2$ | **Rejeita** |

---

### Exercício 3 — AFD sobre $\{a, b\}$ (Slide 8)

Diagrama apresentado no slide:
- Estados: $S_0$ (inicial), $S_1$, $S_2$, $S_3$ (aceitação).
- Transições: $S_0 \xrightarrow{b} S_1$, $S_1 \xrightarrow{a} S_1$, $S_1 \xrightarrow{b} S_2$, $S_2 \xrightarrow{a} S_3$.
- Padrão reconhecido: cadeias da forma $ba^*ba$.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> S0
    S0 --> S1 : b
    S1 --> S1 : a
    S1 --> S2 : b
    S2 --> S3 : a
```

| Cadeia | Caminho / Análise | Resultado |
| :--- | :--- | :---: |
| `baba` | $S_0 \xrightarrow{b} S_1 \xrightarrow{a} S_1 \xrightarrow{b} S_2 \xrightarrow{a} S_3$ | **Aceita** |
| `baaaab` | $S_0 \xrightarrow{b} S_1 \xrightarrow{a^4} S_1 \xrightarrow{b} S_2 \notin F$ | **Rejeita** |
| `baaaaaab` | $S_0 \xrightarrow{b} S_1 \xrightarrow{a^6} S_1 \xrightarrow{b} S_2 \notin F$ | **Rejeita** |
| `baaaaba` | $S_0 \xrightarrow{b} S_1 \xrightarrow{a^4} S_1 \xrightarrow{b} S_2 \xrightarrow{a} S_3$ | **Aceita** |

---

### Exercício 4 — Expressões de Cadeias em AFD (Slide 9)

Diagrama apresentado no slide:
- Estados: $S_0$ (inicial), $S_1$, $S_2$, $S_3$ (aceitação), $S_4$.
- Transições: $S_0 \xrightarrow{a} S_1$, $S_1 \xrightarrow{b} S_2$, $S_2 \xrightarrow{b} S_2$, $S_2 \xrightarrow{a} S_3$, $S_3 \xrightarrow{a} S_4$, $S_4 \xrightarrow{b} S_3$.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> S0
    S0 --> S1 : a
    S1 --> S2 : b
    S2 --> S2 : b
    S2 --> S3 : a
    S3 --> S4 : a
    S4 --> S3 : b
```

Análise das cadeias propostas (considerando $m \ge 1, n \ge 0$):
- **`ab^m(ab)^nba`**: **Rejeita** — após atingir $S_3$ (com `a`), o sufixo final `ba` não conduz a $S_3$ (de $S_3$ só sai `a`, levando a $S_4 \notin F$).
- **`ab^mab(ba)^n`**: **Rejeita** — em $S_2$, ao ler `a` vai para $S_3$, mas em seguida lê `b` (que não possui transição saindo de $S_3$).
- **`ab^mba(ab)^n`**: **Aceita** — $S_0 \xrightarrow{a} S_1 \xrightarrow{b} S_2 \xrightarrow{b^m} S_2 \xrightarrow{a} S_3 \xrightarrow{(ab)^n} S_3 \in F$.

---

## 6. Anexo no Material (Slide 10)

O último slide apresenta uma **tabela ASCII de 7 bits** ($b_7 b_6 b_5$ nas colunas de $0$ a $7$ e $b_4 b_3 b_2 b_1$ nas linhas de $0$ a $15$), utilizada como referência para codificação binária de caracteres/símbolos de alfabetos.

---

## 7. Pontos-Chave para Estudo e Prova

1. **5-tupla do AFD:** Memorize $M = (Q, \Sigma, \delta, q_0, F)$ e o significado de cada componente, especialmente que $\delta: Q \times \Sigma \to Q$ é uma função determinística (para cada par estado-símbolo há um único estado destino; nos diagramas simplificados de aula, transições ausentes equivalem a ir para um estado de erro/rejeição).
2. **Aceitação vs. Rejeição:** Só depende do estado em que o autômato **termina** após consumir toda a cadeia. Passar por um estado de aceitação no meio do caminho não garante aceitação se o estado final não pertencer a $F$.
3. **Linguagem vs. Cadeia:** $L(M)$ é um **conjunto de cadeias**. Uma máquina reconhece exatamente **uma** linguagem (que pode ser $\emptyset$ se nenhuma cadeia for aceita).
4. **Cuidado com o zero:** Ao descrever linguagens com contagens pares (como em $M_1$), lembre-se de que **zero é par** (logo, $0$ zeros após o último `1` é aceito).
