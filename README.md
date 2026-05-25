# Aura Notes

Aplicação simples de notas feita com HTML, CSS e JavaScript puro.

O projeto permite:
- adicionar notas
- remover notas
- pesquisar notas
- salvar dados no navegador usando localStorage

---

# Tecnologias usadas

- HTML
- CSS
- JavaScript

---

# Estrutura do projeto

```text
aura-notes/
│
├── index.html
├── style.css
└── script.js
```

---

# Objetivo do projeto

O objetivo é praticar conceitos fundamentais de front-end:
- manipulação do DOM
- eventos
- arrays
- funções
- renderização dinâmica
- localStorage
- busca em tempo real

---

# 1. Construindo o HTML

Arquivo:

```text
index.html
```

## Estrutura principal

Criamos:
- container principal
- input de pesquisa
- textarea
- botão
- contador
- container das notas

## HTML base

```html
<div class="container">

  <h1>Aura Notes</h1>

  <input type="text"
         id="search"
         placeholder="Pesquisar notas...">

  <div class="note-box">

    <textarea id="noteInput"></textarea>

    <button id="addBtn">
      Salvar
    </button>

  </div>

  <p id="counter">0 notas</p>

  <div id="notesContainer"></div>

</div>
```

---

# 2. Estilizando com CSS

Arquivo:

```text
style.css
```

## Objetivo do CSS

Criar:
- visual dark mode
- layout centralizado
- cards para notas
- botão estilizado

## Conceitos usados

- flexbox
- background
- border-radius
- padding
- hover

---

# 3. Capturando elementos do DOM

Arquivo:

```text
script.js
```

## Pegando elementos HTML

```js
const noteInput = document.getElementById("noteInput")

const addBtn = document.getElementById("addBtn")

const notesContainer =
  document.getElementById("notesContainer")

const counter =
  document.getElementById("counter")

const search =
  document.getElementById("search")
```

---

# 4. Criando armazenamento de notas

## Recuperando notas salvas

```js
let notes = JSON.parse(
  localStorage.getItem("notes")
) || []
```

## Funcionamento

### localStorage.getItem("notes")

Busca dados salvos no navegador.

### JSON.parse()

Transforma texto em array JavaScript.

### || []

Caso não exista nada salvo:
usa array vazio.

---

# 5. Salvando notas

## Função saveNotes

```js
function saveNotes(){

  localStorage.setItem(
    "notes",
    JSON.stringify(notes)
  )

}
```

## Funcionamento

### JSON.stringify()

Transforma array em texto.

### localStorage.setItem()

Salva dados no navegador.

---

# 6. Renderizando notas na tela

## Função renderNotes

```js
function renderNotes(filteredNotes = notes)
```

## Objetivo

Percorrer o array e criar elementos HTML dinamicamente.

## Limpando container

```js
notesContainer.innerHTML = ""
```

Evita duplicação de elementos.

## Percorrendo notas

```js
filteredNotes.forEach((note, index) => {
```

## Criando elemento HTML

```js
const div = document.createElement("div")
```

## Adicionando classe CSS

```js
div.classList.add("note")
```

## Inserindo conteúdo

```js
div.innerHTML = `
  <p>${note}</p>

  <span class="delete"
        data-index="${index}">
    ✖
  </span>
`
```

## Adicionando na tela

```js
notesContainer.appendChild(div)
```

---

# 7. Adicionando novas notas

## Evento de clique

```js
addBtn.addEventListener("click", () => {
```

Executa código ao clicar no botão.

## Pegando valor digitado

```js
const text = noteInput.value.trim()
```

## Validação

```js
if(text === "") return
```

Evita salvar notas vazias.

## Adicionando no array

```js
notes.push(text)
```

## Atualizando aplicação

```js
saveNotes()

renderNotes()
```

## Limpando textarea

```js
noteInput.value = ""
```

---

# 8. Removendo notas

## Delegação de eventos

```js
notesContainer.addEventListener("click", (e) => {
```

Escuta cliques dentro do container.

## Verificando botão delete

```js
if(e.target.classList.contains("delete"))
```

## Pegando índice

```js
const index = e.target.dataset.index
```

## Removendo do array

```js
notes.splice(index, 1)
```

## Atualizando tela

```js
saveNotes()

renderNotes()
```

---

# 9. Implementando pesquisa

## Evento input

```js
search.addEventListener("input", () => {
```

Executa enquanto usuário digita.

## Texto pesquisado

```js
const value = search.value.toLowerCase()
```

## Filtrando notas

```js
const filtered = notes.filter(note =>
  note.toLowerCase().includes(value)
)
```

## Renderizando filtradas

```js
renderNotes(filtered)
```

---

# Conceitos aprendidos

Durante o projeto foram utilizados:

- variáveis
- arrays
- objetos
- funções
- eventos
- DOM
- renderização dinâmica
- localStorage
- JSON
- filter
- forEach
- splice
- includes

---

# Melhorias futuras

Possíveis evoluções:
- modo escuro/claro
- editar notas
- categorias
- animações
- Firebase
- autenticação
- React
- backend

---

# Conclusão

O Aura Notes é um projeto simples, mas aborda conceitos fundamentais usados no desenvolvimento front-end moderno.

Ele serve como base para compreender:
- fluxo de dados
- interação do usuário
- manipulação da interface
- persistência de informações no navegado