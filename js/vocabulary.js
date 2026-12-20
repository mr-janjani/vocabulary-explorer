"use strict";

window.VocabularyData = Object.freeze({
  items: Object.freeze([
    { id: "book", word: "Book", translation: "Buku", image: "assets/images/vocabulary/classroom-objects/book.webp", pronunciation: "Book" },
    { id: "notebook", word: "Notebook", translation: "Buku catatan", image: "assets/images/vocabulary/classroom-objects/notebook.webp", pronunciation: "Notebook" },
    { id: "pencil", word: "Pencil", translation: "Pensil", image: "assets/images/vocabulary/classroom-objects/pencil.webp", pronunciation: "Pencil" },
    { id: "pen", word: "Pen", translation: "Pulpen", image: "assets/images/vocabulary/classroom-objects/pen.webp", pronunciation: "Pen" },
    { id: "eraser", word: "Eraser", translation: "Penghapus", image: "assets/images/vocabulary/classroom-objects/eraser.webp", pronunciation: "Eraser" },
    { id: "ruler", word: "Ruler", translation: "Penggaris", image: "assets/images/vocabulary/classroom-objects/ruler.webp", pronunciation: "Ruler" },
    { id: "sharpener", word: "Sharpener", translation: "Rautan", image: "assets/images/vocabulary/classroom-objects/sharpener.webp", pronunciation: "Sharpener" },
    { id: "school-bag", word: "School bag", translation: "Tas sekolah", image: "assets/images/vocabulary/classroom-objects/school-bag.webp", pronunciation: "School bag" },
    { id: "desk", word: "Desk", translation: "Meja belajar", image: "assets/images/vocabulary/classroom-objects/desk.webp", pronunciation: "Desk" },
    { id: "chair", word: "Chair", translation: "Kursi", image: "assets/images/vocabulary/classroom-objects/chair.webp", pronunciation: "Chair" },
    { id: "whiteboard", word: "Whiteboard", translation: "Papan tulis putih", image: "assets/images/vocabulary/classroom-objects/whiteboard.webp", pronunciation: "Whiteboard" },
    { id: "marker", word: "Marker", translation: "Spidol", image: "assets/images/vocabulary/classroom-objects/marker.webp", pronunciation: "Marker" },
    { id: "chalk", word: "Chalk", translation: "Kapur", image: "assets/images/vocabulary/classroom-objects/chalk.webp", pronunciation: "Chalk" },
    { id: "pencil-case", word: "Pencil case", translation: "Tempat pensil", image: "assets/images/vocabulary/classroom-objects/pencil-case.webp", pronunciation: "Pencil case" },
    { id: "scissors", word: "Scissors", translation: "Gunting", image: "assets/images/vocabulary/classroom-objects/scissors.webp", pronunciation: "Scissors" },
    { id: "glue", word: "Glue", translation: "Lem", image: "assets/images/vocabulary/classroom-objects/glue.webp", pronunciation: "Glue" },
    { id: "paper", word: "Paper", translation: "Kertas", image: "assets/images/vocabulary/classroom-objects/paper.webp", pronunciation: "Paper" },
    { id: "crayon", word: "Crayon", translation: "Krayon", image: "assets/images/vocabulary/classroom-objects/crayon.webp", pronunciation: "Crayon" },
    { id: "clock", word: "Clock", translation: "Jam dinding", image: "assets/images/vocabulary/classroom-objects/clock.webp", pronunciation: "Clock" },
    { id: "backpack", word: "Backpack", translation: "Ransel", image: "assets/images/vocabulary/classroom-objects/backpack.webp", pronunciation: "Backpack" }
  ]),

  getById(id) {
    return this.items.find((item) => item.id === id);
  },

  search(query) {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [...this.items];
    }

    return this.items.filter((item) =>
      item.word.toLowerCase().includes(normalized) ||
      item.translation.toLowerCase().includes(normalized) ||
      item.id.includes(normalized)
    );
  }
});
