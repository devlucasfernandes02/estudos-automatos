# Mapeamento: `automatos_com_pilha.pdf` — Autômatos com Pilha

> **Fonte:** Slides `automatos_com_pilha.pdf` (7 páginas).

## 1. Definição Formal (Slide 3)
Um Autômato com Pilha (AP) é definido como uma **7-upla** (ou 6-upla conforme notação; nos slides é apresentada como 6-upla):

$$(Q, \Sigma, \Gamma, \delta, q_0, F)$$

- $Q$: conjunto finito de estados.
- $\Sigma$: alfabeto de entrada.
- $\Gamma$: alfabeto da pilha.
- $\delta$: função de transição:
  $$\delta: Q \times (\Sigma \cup \{\varepsilon\}) \times (\Gamma \cup \{\varepsilon\}) \to \mathcal{P}(Q \times (\Gamma \cup \{\varepsilon\}))$$
- $q_0 \in Q$: estado inicial.
- $F \subseteq Q$: conjunto de estados finais.

*(Nota: o símbolo `$` é usado nos exemplos dos slides como marcador de fundo da pilha, empilhado na transição inicial $\varepsilon, \varepsilon \to \$$).*

---

## 2. Exemplos Mapeados nos Slides

### Exemplo 1 — Linguagem $L = \{0^n 1^n \mid n \ge 0\}$ (Slide 2)
- $q_1$ (inicial e final): transição $(\varepsilon, \varepsilon \to \$)$ vai para $q_2$.
- $q_2$: para cada `0` lido, empilha `0` $(0, \varepsilon \to 0)$; ao ler `1` e desempilhar `0` $(1, 0 \to \varepsilon)$, vai para $q_3$.
- $q_3$: para cada `1` lido, desempilha `0` $(1, 0 \to \varepsilon)$. Quando encontra `$` no topo $(\varepsilon, \$ \to \varepsilon)$, vai para $q_4$ (final).

### Exemplo 2 — Palíndromos Pares $L = \{ww^R \mid w \in \{0, 1\}^*\}$ (Slide 4)
- $q_1$ (inicial e final): $(\varepsilon, \varepsilon \to \$) \to q_2$.
- $q_2$: empilha `0` ou `1` lidos da entrada $(0, \varepsilon \to 0)$ e $(1, \varepsilon \to 1)$.
- Transição não-determinística vazia $(\varepsilon, \varepsilon \to \varepsilon)$ de $q_2$ para $q_3$ ("adivinha" o meio da palavra).
- $q_3$: casa e desempilha cada símbolo $(0, 0 \to \varepsilon)$ e $(1, 1 \to \varepsilon)$.
- $(\varepsilon, \$ \to \varepsilon) \to q_4$ (final).

### Exemplo 3 — $L = \{w \in \{a, b\}^* \mid w = a^n b^n \text{ ou } b^n a^n, \ n \ge 1\}$ (Slides 5 e 6)
- Estado inicial $q_8$ ramifica não-deterministicamente via $(\varepsilon, \varepsilon; \varepsilon)$ para dois ramos:
  - **Ramo superior ($a^n b^n$):** $q_0$ (final no slide, ou inicial do ramo) $\xrightarrow{\varepsilon, \varepsilon; \$} q_1 \xrightarrow{a, \varepsilon; a} q_1 \xrightarrow{b, a; \varepsilon} q_2 \xrightarrow{b, a; \varepsilon} q_2 \xrightarrow{\varepsilon, \$; \varepsilon} q_3$ (final).
  - **Ramo inferior ($b^n a^n$):** $q_4 \xrightarrow{\varepsilon, \varepsilon; \$} q_5 \xrightarrow{b, \varepsilon; b} q_5 \xrightarrow{a, b; \varepsilon} q_6 \xrightarrow{a, b; \varepsilon} q_6 \xrightarrow{\varepsilon, \$; \varepsilon} q_7$ (final).

### Exemplo 4 — Mesma quantidade de `a`s e `b`s (Slide 7)
$$L = \{w \in \{a, b\}^* \mid \text{quantidade de } a\text{'s em } w = \text{quantidade de } b\text{'s}\}$$
- $q_0 \xrightarrow{\varepsilon, \varepsilon; \$} q_1$.
- Em $q_1$:
  - Se lê `a` e topo é `b`: desempilha `b` $(a, b; \varepsilon)$.
  - Se lê `b` e topo é `a`: desempilha `a` $(b, a; \varepsilon)$.
  - Se lê `a` e topo é `a` ou `$`: vai para $q_2$ mantendo topo e empilha `a` na volta $(\varepsilon, \varepsilon; a)$.
  - Se lê `b` e topo é `b` ou `$`: vai para $q_4$ mantendo topo e empilha `b` na volta $(\varepsilon, \varepsilon; b)$.
- Quando a pilha volta a ter apenas `$`, $(\varepsilon, \$; \varepsilon) \to q_3$ (final).
