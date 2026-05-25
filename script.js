const noteInput = document.getElementById("noteInput")
const addBtn = document.getElementById("addBtn")
const notesContainer = document.getElementById("notesContainer")
const counter = document.getElementById("counter")
const search = document.getElementById("search")

let notes = JSON.parse(localStorage.getItem("notes")) || []

function saveNotes(){
  localStorage.setItem("notes", JSON.stringify(notes))
}

function renderNotes(filteredNotes = notes){

  notesContainer.innerHTML = ""

  filteredNotes.forEach((note, index) => {

    const div = document.createElement("div")
    div.classList.add("note")

    div.innerHTML = `
      <p>${note}</p>
      <span class="delete" data-index="${index}">
        ✖
      </span>
    `

    notesContainer.appendChild(div)
  })

  counter.innerText = `${notes.length} notas`
}

addBtn.addEventListener("click", () => {

  const text = noteInput.value.trim()

  if(text === "") return

  notes.push(text)

  saveNotes()
  renderNotes()

  noteInput.value = ""
})

notesContainer.addEventListener("click", (e) => {

  if(e.target.classList.contains("delete")){

    const index = e.target.dataset.index

    notes.splice(index, 1)

    saveNotes()
    renderNotes()
  }
})

search.addEventListener("input", () => {

  const value = search.value.toLowerCase()

  const filtered = notes.filter(note =>
    note.toLowerCase().includes(value)
  )

  renderNotes(filtered)
})

renderNotes()