const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

// Card events
for (const card of cards) {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
}

// List events
for (const list of lists) {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
}

// --- Functions ---

function dragStart(e) {
    // Guarda el ID del elemento que arrastras
    // Así el destino sabe qué elemento se está moviendo
    e.dataTransfer.setData("text/plain", this.id);
}

function dragEnd(e) {
    console.log("Drag ended");
}

function dragOver(e) {
    // Sin esta línea, el navegador NO permite soltar elementos
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
    this.classList.add("over");
}

function dragLeave(e) {
    this.classList.remove("over");
}

function dragDrop(e) {
    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);
    this.appendChild(card);
    this.classList.remove("over");
}   
