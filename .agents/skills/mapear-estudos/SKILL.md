---
name: mapear-estudos
description: >-
  Mapeia arquivos PDF e materiais de estudo de Linguagens Formais e Autômatos
  na pasta do projeto, gerando arquivos Markdown separados por tópico na pasta
  mapeamento/. Use quando o usuário pedir para mapear novos PDFs, atualizar
  resumos ou extrair definições de livros e slides.
---

# Skill: Mapear Estudos

Esta skill orienta o mapeamento sistemático dos materiais didáticos (PDFs de aulas e livros) em arquivos Markdown separados e organizados.

## Estrutura de Saída

Cada material ou tema deve ser salvo em um arquivo separado dentro de `mapeamento/`:

- `mapeamento/README.md` — Índice geral dos materiais mapeados.
- `mapeamento/livro_turing_e_chomsky.md` — Mapeamento do `Livro.pdf` com foco em todos os tipos de Máquina de Turing e Hierarquia de Chomsky.
- `mapeamento/automatos_finitos.md` — Mapeamento de `automatos_finitos.pdf`.
- `mapeamento/automatos_com_pilha.md` — Mapeamento de `automatos_com_pilha.pdf`.
- `mapeamento/gramatica_livre_de_contexto.md` — Mapeamento consolidado de `gramatica_livre_de_contexto*.pdf`.
- `mapeamento/automato_linearmente_limitado.md` — Mapeamento de `Autômato_linearmente_limitado.pdf`.
- `mapeamento/maquina_turing_fita_finita.md` — Mapeamento de `Maquina de turing com fita finita.pdf`.

## Procedimento

1. **Listar os arquivos** na raiz do projeto para identificar PDFs novos ou atualizados.
2. **Ler cada PDF** utilizando a ferramenta `read_file` (que renderiza as páginas e extrai texto/diagramas).
3. **Extrair de forma estruturada**:
   - Definições formais (tuplas, alfabetos, funções de transição, condições de parada/aceitação).
   - Classificações, variantes e equivalências (ex.: tipos de Máquina de Turing, níveis da Hierarquia de Chomsky).
   - Exemplos concretos presentes no material (autômatos, gramáticas, palavras aceitas/rejeitadas).
   - Comparações e propriedades de fechamento.
4. **Manter separação rigorosa**: cada assunto em seu respectivo arquivo em `mapeamento/`, sem misturar conteúdos de arquivos diferentes.
5. **Validar**: conferir se todos os PDFs listados possuem seção correspondente no `mapeamento/README.md`.
