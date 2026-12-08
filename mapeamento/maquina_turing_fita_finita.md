# Aplicações Simples de Máquina de Turing (Fita Infinita com Entrada Finita)

> **Fonte:** `Maquina de turing com fita finita.pdf` (Aula de Linguagens Formais e Autômatos — 22 slides).
>
> **Nota sobre o título do arquivo:** Embora o nome do PDF seja `Maquina de turing com fita finita.pdf`, o conteúdo dos slides aborda **aplicações simples de Máquinas de Turing determinísticas com fita infinita bilateral, entrada finita, uma fita e um cabeçote** ("Fita infinita não significa entrada infinita").

---

## 1. Convenções e Definição Formal

### Fita Infinita vs. Entrada Finita
- **Fita infinita bilateral:** estende-se para ambos os lados com posições inteiras ($\dots, -2, -1, 0, 1, 2, \dots$).
- **Entrada finita:** a palavra de entrada $w$ começa na posição `0`, e o cabeçote também inicia em `h = 0`. Todas as demais células contêm o símbolo branco `□`.
- **Espaço disponível:** em qualquer quantidade finita de passos, a máquina visita apenas uma região finita da fita, mas pode alcançar células novas além da entrada original (como a posição `-1` ou posições à direita).
- **Diferença fundamental:** `□` é o símbolo de branco na fita; $\varepsilon$ é a palavra vazia. São objetos distintos.

### Definição Formal
A Máquina de Turing é definida pela 7-tupla:

$$M = (Q, \Sigma, \Gamma, \delta, q_0, A, R)$$

| Símbolo | Significado |
| :--- | :--- |
| $Q$ | Conjunto finito de estados do controle |
| $\Sigma$ | Alfabeto permitido na entrada |
| $\Gamma$ | Alfabeto da fita: entrada, branco (`□`) e possíveis marcadores (`□` $\in \Gamma$ e `□` $\notin \Sigma$) |
| $\delta$ | Função de transição: lê, escreve, move e escolhe o próximo estado |
| $q_0$ | Estado inicial de cada aplicação |
| $A$ e $R$ | Estados de parada: **A**ceitação/conclusão e **R**ejeição |

### Transição, Configuração e Regra Padrão
- **Transição:** $\delta(q, a) = (p, b, d)$, onde $d \in \{E, D, P\}$ (**E**squerda: $h' = h - 1$; **D**ireita: $h' = h + 1$; **P**ermanece: $h' = h$).
  - No grafo de estados, aparece como aresta $q \to p$ rotulada `a/b, d`.
- **Configuração:** $C_t = (q_t, h_t, T_t)$, contendo o estado atual $q_t$, a posição do cabeçote $h_t$ e o conteúdo da fita $T_t$ após $t$ passos.
- **Regra padrão (omissão):** toda combinação `(estado, símbolo)` não listada na tabela vai para $R$, mantém o símbolo e usa `P`. Os estados $A$ e $R$ não possuem transições de saída.

### Dois Tipos de Aplicação (Contratos)
1. **Transformador (Computador de função):** o resultado é o **conteúdo da fita ao entrar em $A$** (ex.: `101 → 010`).
2. **Decisor:** para em $A$ ou $R$ para toda entrada do domínio (ex.: `101 → A`, `1011 → R`).

---

## 2. Aplicações Resolvidas

### Aplicação 1: Complementar Todos os Bits
- **Problema:** trocar cada `0` por `1` e cada `1` por `0`, preservando a ordem (inclusive $\varepsilon \to \varepsilon$).
- **Especificação:** $\Sigma = \{0, 1\}$, $\Gamma = \{0, 1, \square\}$, $Q = \{C, A, R\}$, estado inicial `C`.

| $q$ | Lê | $q'$ | Escreve | Move |
| :--- | :--- | :--- | :--- | :--- |
| `C` | `0` | `C` | `1` | `D` |
| `C` | `1` | `C` | `0` | `D` |
| `C` | `□` | `A` | `□` | `P` |

```mermaid
stateDiagram-v2
    [*] --> C
    C --> C : "0/1, D\n1/0, D"
    C --> A : "□/□, P"
```

- **Execução de `101` (4 passos $\to$ `010`):**
  - `t=0`: `C`, `h=0`, fita `101` $\xrightarrow{C,1 \to C,0,D}$ `t=1`: `C`, `h=1`, fita `001`
  - `t=1` $\xrightarrow{C,0 \to C,1,D}$ `t=2`: `C`, `h=2`, fita `011`
  - `t=2` $\xrightarrow{C,1 \to C,0,D}$ `t=3`: `C`, `h=3` (`□`), fita `010`
  - `t=3` $\xrightarrow{C,\square \to A,\square,P}$ `t=4`: `A`, `h=3`, fita `010`
- **Invariante e Custo:** quando o cabeçote está na posição $k$, os $k$ primeiros bits já foram complementados e os demais permanecem intactos. Para entrada de tamanho $n$, executa exatamente **$n + 1$ transições** (inclusive para $n = 0$).

---

### Aplicação 2: Somar Uma Unidade em Unário (Sucessor Unário)
- **Problema:** calcular $f(1^n) = 1^{n+1}$ para $n \ge 0$ (onde $0$ é representado por $\varepsilon$, $1$ por `1`, $3$ por `111`).
- **Estratégia:** percorrer todos os `1` existentes para a direita e escrever `1` no primeiro `□` encontrado.
- **Especificação:** $\Sigma = \{1\}$, $\Gamma = \{1, \square\}$, $Q = \{U, A, R\}$, estado inicial `U`.

| $q$ | Lê | $q'$ | Escreve | Move |
| :--- | :--- | :--- | :--- | :--- |
| `U` | `1` | `U` | `1` | `D` |
| `U` | `□` | `A` | `1` | `P` |

- **Execução de `111` (3 $\to$ 4):** 3 passos em `U` lendo `1` e movendo `D`, mais 1 passo em `h=3` lendo `□`, escrevendo `1` e parando em `A` (`1111`).
- **Custo:** para $1^n$, executa **$n + 1$ passos** (para $\varepsilon$, apenas $\delta(U, \square) = (A, 1, P)$).

---

### Aplicação 3: Somar Dois Números em Unário
- **Contrato:** $1^m\#1^n \to 1^{m+n}$, com $m, n \ge 0$. O símbolo `#` separa as parcelas (ex.: `11#1` representa $2 + 1 \to 111$).
- **Estratégia em 3 fases:**
  1. `L`: percorrer o primeiro bloco até encontrar `#` e substituí-lo por `1` (criando temporariamente $m + n + 1$ símbolos `1`).
  2. `S`: percorrer o segundo bloco até o primeiro `□` e voltar uma célula à esquerda (`E`).
  3. `F`: apagar o último `1` (escrevendo `□`) e concluir em `A`, deixando exatamente $m + n$ símbolos `1`.
- **Especificação:** $\Sigma = \{1, \#\}$, $\Gamma = \{1, \#, \square\}$, $Q = \{L, S, F, A, R\}$, estado inicial `L`.

| $q$ | Lê | $q'$ | Escreve | Move |
| :--- | :--- | :--- | :--- | :--- |
| `L` | `1` | `L` | `1` | `D` |
| `L` | `#` | `S` | `1` | `D` |
| `S` | `1` | `S` | `1` | `D` |
| `S` | `□` | `F` | `□` | `E` |
| `F` | `1` | `A` | `□` | `P` |

```mermaid
stateDiagram-v2
    [*] --> L
    L --> L : "1/1, D"
    L --> S : "#/1, D"
    S --> S : "1/1, D"
    S --> F : "□/□, E"
    F --> A : "1/□, P"
```

- **Casos-limite e Entradas Malformadas:**
  - `#` ($0 + 0$) $\to \varepsilon$ em `A`
  - `#11` ($0 + 2$) $\to$ `11` em `A`
  - `11#` ($2 + 0$) $\to$ `11` em `A`
  - `11` (sem separador) $\to$ `L` lê `□` e cai na regra padrão para `R` (rejeição)
  - `1##1` (dois separadores) $\to$ `S` lê `#` e cai na regra padrão para `R` (rejeição)
- **Custo:** para entradas válidas, executa exatamente **$m + n + 3$ transições** (toda entrada termina).

---

### Aplicação 4: Incrementar um Número Binário (Sucessor Binário)
- **Problema:** somar `1` a um número binário (ex.: `1011` $\to$ `1100`, ou $11_{10} \to 12_{10}$). Zeros iniciais são permitidos; $\varepsilon$ representa $0$ e produz `1`.
- **Estratégia em 2 fases:**
  1. `V` (**varrer**): caminhar para a direita até encontrar o primeiro `□` e voltar uma célula (`E`) para posicionar-se no bit menos significativo.
  2. `C` (**transportar 1 / carry**): caminhar para a esquerda:
     - Se ler `1`: escreve `0` e continua à esquerda em `C`.
     - Se ler `0`: escreve `1` e conclui em `A`.
     - Se ler `□` (caso em que todos os bits eram `1`, ex.: `111` $\to$ `1000`): escreve `1` na célula `-1` (à esquerda) e conclui em `A`.
- **Especificação:** $\Sigma = \{0, 1\}$, $\Gamma = \{0, 1, \square\}$, $Q = \{V, C, A, R\}$, estado inicial `V`.

| $q$ | Lê | $q'$ | Escreve | Move |
| :--- | :--- | :--- | :--- | :--- |
| `V` | `0` | `V` | `0` | `D` |
| `V` | `1` | `V` | `1` | `D` |
| `V` | `□` | `C` | `□` | `E` |
| `C` | `0` | `A` | `1` | `P` |
| `C` | `1` | `C` | `0` | `E` |
| `C` | `□` | `A` | `1` | `P` |

- **Uso de célula à esquerda (ampliação da região usada):** para a entrada `111`, em `t = 7` o cabeçote chega à posição `-1` (que inicialmente continha `□`) e grava `1`, produzindo `1000` na fita sem precisar deslocar os demais bits.
- **Nota sobre a posição final:** a saída correta não exige que o cabeçote volte ao início (`h = 0`); em `1011` $\to$ `1100`, o cabeçote termina em `h = 1`.
- **Custo:** se a entrada tem $n$ bits e termina com $k$ símbolos `1` consecutivos, o custo total é:

$$T(n, k) = n + k + 2$$

  *(Exemplo `1011`: $n = 4$, $k = 2 \implies 4 + 2 + 2 = 8$ passos.)*

---

## 3. Comparação: MT com Fita Infinita (Entrada Finita) vs. ALL (Fita Limitada)

| Aspecto | MT Padrão (deste material) | Autômato Linearmente Limitado (ALL) |
| :--- | :--- | :--- |
| **Tamanho da fita** | Infinita para ambos os lados ($\mathbb{Z}$) | Limitada linearmente a $m \le c \cdot n$ células úteis |
| **Delimitadores** | Não possui fronteiras; usa `□` (branco) ao redor da entrada | Possui fronteiras fixas `[` e `]` que não podem ser cruzadas |
| **Expansão de espaço** | Pode usar células novas (ex.: `-1` em `111 → 1000`) | Não pode ultrapassar `[` ou `]` |
| **Classe de linguagens** | Reconhecíveis por MT (Tipo 0) | Sensíveis ao Contexto (Tipo 1, se não determinístico) |

---

## 4. Pontos-Chave para Prova

1. **Entrada finita $\neq$ fita finita:** na MT padrão, a entrada ocupa posições $0 \dots n-1$, cercada por infinitos `□`. O fato de `111 → 1000` usar a posição `-1` ilustra exatamente a liberdade da fita infinita.
2. **`□` vs. $\varepsilon$:** `□` é um símbolo do alfabeto da fita ($\square \in \Gamma \setminus \Sigma$); $\varepsilon$ é a palavra vazia (entrada de comprimento $0$, onde a célula `0` já começa com `□`).
3. **Regra padrão de transição:** transições omitidas na tabela vão automaticamente para `R` (rejeição), preservam o símbolo e permanecem em `P`.
4. **Invariantes e contagem de passos:** saber justificar por que a máquina sempre para e calcular o número exato de transições (ex.: $n + 1$ no complemento e sucessor unário; $m + n + 3$ na soma unária; $n + k + 2$ no sucessor binário).
