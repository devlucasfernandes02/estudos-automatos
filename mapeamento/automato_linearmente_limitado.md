# Autômato Linearmente Limitado (ALL)

> **Fonte:** `Autômato_linearmente_limitado.pdf` (Linguagens Formais e Autômatos — 39 slides).

---

## 1. Visão Geral e Estrutura

Um **Autômato Linearmente Limitado (ALL)** é uma variação da Máquina de Turing cuja fita regravável possui tamanho **limitado linearmente em função do comprimento da palavra de entrada**.

### Componentes da Máquina
- **Controle finito:** mantém o estado atual (ex.: estado inicial $q_0$).
- **Cabeçote:** lê e escreve uma célula por vez, podendo mover-se para a esquerda (`E`), para a direita (`D`) ou permanecer (`P`).
- **Fita regravável limitada:** contém a palavra de entrada $w$ cercada por dois delimitadores de fronteira protegidos:
  - `[` — fronteira esquerda (posição `0`).
  - `]` — fronteira direita (posição `n + 1`, quando $m = n$).

### Limite Linear da Fita
Seja $w$ a palavra de entrada e $n = |w|$ o seu comprimento. O número de células úteis da fita $m$ obedece à relação:

$$m \le c \cdot n$$

onde $c$ é um fator constante (nos exemplos da aula, $c = 1$, logo $m = n$).

- As fronteiras `[` e `]` **não contam como células úteis** e **permanecem fixas** durante toda a execução.
- O cabeçote pode ler `[` e `]`, mas **não pode cruzar os limites** nem sobrescrever as fronteiras (ao ler `]`, pode voltar à esquerda; ao ler `[`, pode avançar à direita).
- Tudo fora de `[ ... ]` é região inacessível.

---

## 2. Definição Formal

Um Autômato Linearmente Limitado é definido formalmente pela 7-tupla:

$$M = (Q, \Sigma, \Gamma, \delta, q_0, q_{\text{aceita}}, q_{\text{rejeita}})$$

No exemplo principal da aula, a tupla é instanciada como:

$$M = (Q, \Sigma, \Gamma, \delta, q_0, q_9, q_{10})$$

| Símbolo | Significado |
| :--- | :--- |
| $M$ | A máquina completa |
| $Q$ | Conjunto finito de estados do controle |
| $\Sigma$ | Alfabeto da entrada (ex.: $\{a, b, c\}$) |
| $\Gamma$ | Alfabeto da fita, contendo entrada, marcas e fronteiras ($\Sigma \subset \Gamma$, ex.: $\{a, b, c, X, Y, Z, [, ]\}$) |
| $\delta$ | Função de transição que determina o próximo passo |
| $q_0$ | Estado inicial |
| $q_9$ | Estado de aceitação (parada com sucesso) |
| $q_{10}$ | Estado de rejeição (parada com rejeição) |

### Função de Transição ($\delta$)
Cada regra tem a forma:

$$\delta(q, s) = (r, t, d)$$

- $q$: estado atual; $s \in \Gamma$: símbolo lido sob o cabeçote.
- $r \in Q$: próximo estado; $t \in \Gamma$: símbolo escrito na célula atual.
- $d \in \{E, D, P\}$: direção do movimento (**E**squerda, **D**ireita, **P**ermanecer).
- **Atomicidade:** embora didaticamente separada em leitura, escrita e movimento, na definição formal toda transição ocorre em **um único passo atômico**.
- **Exemplo:** $\delta(q_5, a) = (q_6, X, D)$ — estando em $q_5$ e lendo `a`, escreve `X`, muda para $q_6$ e move o cabeçote à direita.

### Configuração ($C$)
A situação completa da máquina em um instante é descrita por uma tripla:

$$C = (q, i, t)$$

- $q$: estado atual do controle.
- $i$: posição do cabeçote na fita (incluindo as fronteiras, de `0` a `m + 1`).
- $t$: conteúdo completo da região da fita (ex.: $C = (q_6, 2, [Xabbcc])$).

---

## 3. Não Determinismo e Resultados de Execução

Ao processar uma entrada, a execução de um ALL pode terminar em **três situações**:
1. **Aceitação:** alcança o estado de aceitação ($q_9$) e para.
2. **Rejeição:** alcança o estado de rejeição ($q_{10}$) e para.
3. **Ciclo (loop):** repete configurações indefinidamente sem atingir parada.

> **Ponto importante:** Uma fita limitada, **por si só, não impede um ciclo**. Exemplo: em `[ab]`, se em estado $A$ lê `a` e vai para direita em $B$, e em $B$ lê `b` e volta para esquerda em $A$, os passos `0` e `2` têm exatamente a mesma configuração.

### Não Determinismo
Em um ALL não determinístico, a partir de uma configuração podem existir múltiplas alternativas de continuação. **Basta existir pelo menos um caminho finito que leve ao estado de aceitação** ($q_9$) para que a palavra seja aceita (mesmo que outros ramos rejeitem em $q_{10}$ ou entrem em ciclo).

---

## 4. Exemplo Principal: $L_1 = \{a^k b^k c^k : k \ge 1\}$

A linguagem $L_1$ exige três blocos em ordem ($a$, depois $b$, depois $c$) com a **mesma quantidade** $k \ge 1$ de símbolos em cada bloco (ex.: `abc`, `aabbcc` com $k=2, n=6$).

### Estratégia do Algoritmo
1. **Validar a ordem dos blocos ($a^+b^+c^+$):** verificar se há pelo menos um `a`, seguido de um ou mais `b`, seguido de um ou mais `c`, sem inversões (ex.: `abcabc` é rejeitada logo nessa fase).
2. **Voltar à fronteira esquerda (`[`):** preparar o cabeçote na posição `1`.
3. **Rodadas de marcação (associação 1-para-1):**
   - Substituir o primeiro `a` livre por `X`.
   - Avançar até o primeiro `b` livre e substituí-lo por `Y`.
   - Avançar até o primeiro `c` livre e substituí-lo por `Z`.
   - Retornar até `[` e repetir enquanto houver `a` não marcado.
4. **Verificação final:** quando não houver mais `a` (ao encontrar `Y` em $q_5$), varrer o restante da fita confirmando que só existem marcas `Y` e `Z` até encontrar `]`. Se sobrar algum `b` ou `c` sem marca (ex.: `aabbccc`), rejeita em $q_{10}$.

```mermaid
flowchart TD
    A["Validar ordem a+b+c+ (q0..q3)"] -->|"Leu ]"| B["Retornar a [ (q4)"]
    B -->|"Avançar para pos. 1"| C{"Em q5: próximo símbolo"}
    C -->|"Lê X"| C
    C -->|"Lê a -> grava X"| D["Buscar b livre (q6)"]
    D -->|"Lê b -> grava Y"| E["Buscar c livre (q7)"]
    E -->|"Lê c -> grava Z"| B
    C -->|"Lê Y (acabaram os a)"| F["Verificar resto só Y e Z (q8)"]
    F -->|"Lê ]"| G["Aceita (q9)"]
    F -->|"Símbolo excedente / erro"| H["Rejeita (q10)"]
```

### Papéis dos Estados
| Estado | Responsabilidade |
| :--- | :--- |
| $q_0, q_1, q_2, q_3$ | Validar a presença e a ordem dos blocos ($a^+b^+c^+$) |
| $q_4$ | Voltar à fronteira esquerda `[` |
| $q_5$ | Escolher o próximo `a` ainda não marcado (ou iniciar checagem final ao ler `Y`) |
| $q_6$ | Buscar um `b` ainda não marcado |
| $q_7$ | Buscar um `c` ainda não marcado |
| $q_8$ | Verificar que restam somente `Y` e `Z` até `]` |
| $q_9$ | Aceitar e parar |
| $q_{10}$ | Rejeitar e parar |

### Tabela de Transições Completa
*(Regra implícita: qualquer combinação `(estado, símbolo)` omitida leva a $q_{10}$, preserva o símbolo e permanece em `P`.)*

| Estado | Lê | Escreve | Move | Próximo | Fase |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $q_0$ | `a` | `a` | `D` | $q_1$ | Validação |
| $q_1$ | `a` | `a` | `D` | $q_1$ | Validação |
| $q_1$ | `b` | `b` | `D` | $q_2$ | Validação |
| $q_2$ | `b` | `b` | `D` | $q_2$ | Validação |
| $q_2$ | `c` | `c` | `D` | $q_3$ | Validação |
| $q_3$ | `c` | `c` | `D` | $q_3$ | Validação |
| $q_3$ | `]` | `]` | `E` | $q_4$ | Fim da validação |
| $q_4$ | `a, b, c, X, Y, Z` | Mesmo símbolo | `E` | $q_4$ | Retorno |
| $q_4$ | `[` | `[` | `D` | $q_5$ | Início da rodada |
| $q_5$ | `X` | `X` | `D` | $q_5$ | Pula `a` marcado |
| $q_5$ | `a` | `X` | `D` | $q_6$ | Marca `a` |
| $q_6$ | `a` ou `Y` | Mesmo símbolo | `D` | $q_6$ | Busca `b` |
| $q_6$ | `b` | `Y` | `D` | $q_7$ | Marca `b` |
| $q_7$ | `b` ou `Z` | Mesmo símbolo | `D` | $q_7$ | Busca `c` |
| $q_7$ | `c` | `Z` | `E` | $q_4$ | Marca `c` e retorna |
| $q_5$ | `Y` | `Y` | `D` | $q_8$ | Fim dos `a` |
| $q_8$ | `Y` ou `Z` | Mesmo símbolo | `D` | $q_8$ | Checagem final |
| $q_8$ | `]` | `]` | `P` | $q_9$ | Aceitação |

### Correção, Espaço e Tempo
- **Invariante de laço:** após $r$ rodadas bem-sucedidas, existem exatamente $r$ marcas `X`, $r$ marcas `Y` e $r$ marcas `Z` na fita.
- **Casos de rejeição ilustrados nos slides:**
  - `aabcc`: falta um `b` para a segunda associação ($q_6$ falha).
  - `aabbccc`: duas associações terminam, mas $q_8$ encontra um `c` excedente na posição 7 e rejeita em $q_{10}$.
- **Complexidade:** espaço $O(n)$ (fita limitada ao tamanho da entrada) e tempo $O(n^2)$:
  - `abc` ($n=3$): 18 passos
  - `aabbcc` ($n=6$): 43 passos
  - `aaabbbccc` ($n=9$): 78 passos
  - `aaaabbbbcccc` ($n=12$): 123 passos

---

## 5. Outros Padrões e Técnicas em ALL

### 5.1 Linguagem das Cópias: $L_2 = \{w\#w : w \in \{0,1\}^*\}$
- Exemplos aceitos: `101#101`, `#` (com $w = \varepsilon$). Exemplo rejeitado: `101#100`.
- **Estratégia:**
  1. Validar o bloco esquerdo e garantir a existência de um único separador `#`.
  2. Em cada rodada, ler o próximo bit não marcado à esquerda, **guardar `0` ou `1` no estado do controle**, marcar com `X`, cruzar `#`, conferir se o próximo bit não marcado à direita é igual, marcar com `Y` e retornar à esquerda.
  3. Ao concluir, verificar que todos os símbolos de ambos os lados foram marcados.

### 5.2 Técnica de Trilhas (Fita Multi-trilha)
- Uma única célula da fita pode armazenar um **par ordenado** como símbolo composto, ex.: `(a, 1)`, `(a, 0)`, `(b, 1)`, `(c, 0)`.
- A primeira trilha preserva a letra original (`a, b, c`) e a segunda trilha registra a marca (`0` = não marcado, `1` = marcado).
- **Vantagem:** armazena mais informação mantendo **exatamente a mesma quantidade de posições** ($m = n$), apenas expandindo o alfabeto da fita $\Gamma$.

---

## 6. Teoria: Decidibilidade e Hierarquia de Chomsky

### Quantidade Finita de Configurações
Para uma entrada que ocupa $m$ células úteis (mais 2 fronteiras), o número total de configurações possíveis $N$ é finito e limitado por:

$$N \le |Q| \cdot (m + 2) \cdot |\Gamma|^m$$

- $|Q|$: quantidade de estados do controle.
- $m + 2$: posições possíveis do cabeçote (células úteis + `[` e `]`).
- $|\Gamma|^m$: conteúdos possíveis das $m$ células úteis.

> Como o grafo de configurações é **finito**, é possível decidir (por busca em grafo) se existe algum caminho de aceitação a partir da configuração inicial.

### Relação com Gramáticas Sensíveis ao Contexto e Comparação de Modelos
As **Gramáticas Sensíveis ao Contexto (Tipo 1)** geram exatamente as mesmas linguagens reconhecidas por **ALLs não determinísticos**.

| Modelo | Memória | Classe de Linguagens |
| :--- | :--- | :--- |
| Autômato Finito | Estado atual | Regulares (Tipo 3) |
| Autômato com Pilha Não Determinístico | Pilha | Livres de Contexto (Tipo 2) |
| **ALL Não Determinístico** | **Fita limitada por $n$** | **Sensíveis ao Contexto (Tipo 1)** |
| Máquina de Turing | Fita sem limite prévio | Reconhecíveis por MT (Tipo 0) |

> **Atenção para prova:** O fato de $L_1 = \{a^k b^k c^k : k \ge 1\}$ admitir um ALL determinístico **não demonstra** a equivalência entre ALL determinístico e ALL não determinístico (esse é o famoso problema em aberto dos ALLs, análogo a $\text{LBA}$ vs. $\text{DLBA}$).

---

## 7. Pontos-Chave para Prova

1. **Diferença central para a MT padrão:** na MT padrão a fita é infinita (sem limite prévio); no ALL a fita é limitada a $m \le c \cdot n$ células úteis entre `[` e `]`.
2. **Fronteiras `[` e `]`:** não são células úteis, não podem ser sobrescritas nem ultrapassadas.
3. **Fita finita $\neq$ ausência de loops:** um ALL pode entrar em ciclo infinito repetindo configurações, mas o conjunto de configurações possíveis é finito ($N \le |Q| \cdot (m+2) \cdot |\Gamma|^m$).
4. **Não determinismo:** basta **um** caminho finito até $q_{\text{aceita}}$ para aceitar a palavra.
5. **Equivalência:** ALL não determinístico $\equiv$ Gramática Sensível ao Contexto.
