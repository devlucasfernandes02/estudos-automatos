---
name: gerar-site-estudos
description: >-
  Constrói e atualiza o site HTML estático e modular de estudos em site/ a partir
  dos arquivos mapeados em mapeamento/. Use quando o usuário pedir para criar,
  atualizar ou adicionar módulos, quizzes ou páginas no site de estudos.
---

# Skill: Gerar Site de Estudos

Esta skill define o padrão para construção e manutenção do site HTML de estudos na pasta `site/`.

## Estrutura Modular Obrigatória

Mantenha tudo bem separado:

```text
site/
├── index.html                  # Página inicial (Hub, visão geral e trilha de estudos)
├── css/
│   └── styles.css              # Estilos globais, tema acadêmico e responsividade
├── js/
│   ├── app.js                  # Navegação, sidebar/menu e utilitários comuns
│   └── quiz.js                 # Lógica interativa de flashcards e quiz de revisão
└── pages/
    ├── hierarquia-chomsky.html # Hierarquia de Chomsky (Tipos 0, 1, 2, 3 e Recursivas)
    ├── maquinas-turing.html    # Todos os tipos de Máquina de Turing + Fita Limitada/Finita
    ├── automatos-finitos.html  # AFD, AFN, AFε, Expressões e Gramáticas Regulares
    ├── automatos-pilha.html    # Autômatos com Pilha (APD, APN) e LLC
    ├── gramaticas-glc.html     # GLC, Árvores, Ambiguidade, FNC, FNG, CYK/Early
    └── quiz.html               # Simulado interativo e flashcards por tema
```

## Requisitos Técnicos

1. **Funcionamento 100% Offline**: usar HTML5, CSS3 e JavaScript puro (sem depender de servidor ou bundler para abrir `site/index.html` diretamente no navegador).
2. **Navegação Consistente**: todas as páginas em `site/pages/` devem compartilhar o mesmo cabeçalho/menu lateral com links relativos corretos para `../index.html` e entre si.
3. **Rigor Acadêmico**: exibir definições formais (tuplas), tabelas comparativas, exemplos práticos e diagramas em SVG/HTML limpos.
4. **Validação**: após editar qualquer página, verificar se todos os links relativos (`href` e `src`) existem no diretório `site/`.
