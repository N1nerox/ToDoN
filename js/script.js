
// === Create button

const newNoteBtn = document.querySelector('#create-button')
const createMenuDisplay = document.querySelector('.create-menu')

newNoteBtn.addEventListener('click', () => {
    createMenuDisplay.style.display = 'block'
})

const createNote = document.querySelector('#create-card__confirm')
const cancelNote = document.querySelector('#create-card__cancel')
const noteMainSection = document.querySelector('.section-note__boxes')

createNote.addEventListener('click', () => {
    const titleNoteValue = document.querySelector('#input-card__title').value
    const contentNoteValue = document.querySelector('#input-card__content').value

    const titleNote = document.createElement('div')
    titleNote.classList.add('note-card__title')
    const contentNote = document.createElement('div')
    contentNote.classList.add('note-card__content')
    titleNote.textContent = titleNoteValue
    contentNote.textContent = contentNoteValue

    const noteDoneBtn = document.createElement('div')
    noteDoneBtn.classList.add('note-card__success_button')
    noteDoneBtn.textContent = '✔'
    const noteDeleteBtn = document.createElement('div')
    noteDeleteBtn.classList.add('note-card__delete_button')
    noteDeleteBtn.textContent = '✖'
    const noteButtons = document.createElement('div')
    noteButtons.classList.add('note-card__buttons')
    noteButtons.appendChild(noteDeleteBtn)
    noteButtons.appendChild(noteDoneBtn)

    const cardNote = document.createElement('article')
    cardNote.classList.add('note-card')

    cardNote.appendChild(titleNote)
    cardNote.appendChild(contentNote)
    cardNote.appendChild(noteButtons)


    noteMainSection.appendChild(cardNote)

    createMenuDisplay.style.display = 'none'
})

cancelNote.addEventListener('click', () => {
    createMenuDisplay.style.display = 'none'
})



// === Note Card Buttons

// const deleteBtn = document.querySelector('.note-card__delete_button')
// const doneBtn = document.querySelector('.note-card__success_button')

console.log(noteMainSection)
noteMainSection.addEventListener('click', (event) => {
    console.log(event.target)
    if (event.target.matches('.note-card__delete_button')) {
        event.target.closest('.note-card').remove()
    } else if (event.target.matches('.note-card__success_button')) {
        event.target.closest('.note-card').classList.toggle('done')
    } 
})