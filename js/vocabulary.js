"use strict";

window.VocabularyData = Object.freeze({
  categories: Object.freeze([
    Object.freeze({ 
      id: "classroom-objects", 
      name: "Classroom Objects", 
      description: "Learn words for things in and around the classroom.", 
      image: "assets/images/vocabulary/classroom-objects/book.webp", 
      count: 20 
    }),
    Object.freeze({ 
      id: "daily-actions", 
      name: "Daily Actions", 
      description: "Learn common English verbs through everyday activities.", 
      image: "assets/images/vocabulary/daily-actions/wake-up.webp", 
      count: 20 
    }),
    Object.freeze({ 
      id: "animals", 
      name: "Animals", 
      description: "Learn common animal names at Pre-A1–A1 level.", 
      image: "assets/images/vocabulary/animals/cat.webp", 
      count: 20 
    }),
    Object.freeze({ 
      id: "fruits", 
      name: "Fruits", 
      description: "Learn the names of common fruits in English.", 
      image: "assets/images/vocabulary/fruits/apple.webp", 
      count: 20 
    })
  ]),
  items: Object.freeze([
    { id: "book", category: "classroom-objects", word: "Book", translation: "Buku", image: "assets/images/vocabulary/classroom-objects/book.webp", pronunciation: "Book", example: "I read a book.", exampleTranslation: "Saya membaca buku." },
    { id: "notebook", category: "classroom-objects", word: "Notebook", translation: "Buku catatan", image: "assets/images/vocabulary/classroom-objects/notebook.webp", pronunciation: "Notebook", example: "I write in my notebook.", exampleTranslation: "Saya menulis di buku catatan." },
    { id: "pencil", category: "classroom-objects", word: "Pencil", translation: "Pensil", image: "assets/images/vocabulary/classroom-objects/pencil.webp", pronunciation: "Pencil", example: "I draw with a pencil.", exampleTranslation: "Saya menggambar dengan pensil." },
    { id: "pen", category: "classroom-objects", word: "Pen", translation: "Pulpen", image: "assets/images/vocabulary/classroom-objects/pen.webp", pronunciation: "Pen", example: "I write with my pen.", exampleTranslation: "Saya menulis dengan pulpen." },
    { id: "eraser", category: "classroom-objects", word: "Eraser", translation: "Penghapus", image: "assets/images/vocabulary/classroom-objects/eraser.webp", pronunciation: "Eraser", example: "I use an eraser.", exampleTranslation: "Saya menggunakan penghapus." },
    { id: "ruler", category: "classroom-objects", word: "Ruler", translation: "Penggaris", image: "assets/images/vocabulary/classroom-objects/ruler.webp", pronunciation: "Ruler", example: "I measure with a ruler.", exampleTranslation: "Saya mengukur dengan penggaris." },
    { id: "sharpener", category: "classroom-objects", word: "Sharpener", translation: "Rautan", image: "assets/images/vocabulary/classroom-objects/sharpener.webp", pronunciation: "Sharpener", example: "I use a sharpener.", exampleTranslation: "Saya menggunakan rautan." },
    { id: "school-bag", category: "classroom-objects", word: "School bag", translation: "Tas sekolah", image: "assets/images/vocabulary/classroom-objects/school-bag.webp", pronunciation: "School bag", example: "My school bag is blue.", exampleTranslation: "Tas sekolah saya berwarna biru." },
    { id: "desk", category: "classroom-objects", word: "Desk", translation: "Meja belajar", image: "assets/images/vocabulary/classroom-objects/desk.webp", pronunciation: "Desk", example: "My book is on the desk.", exampleTranslation: "Buku saya ada di meja." },
    { id: "chair", category: "classroom-objects", word: "Chair", translation: "Kursi", image: "assets/images/vocabulary/classroom-objects/chair.webp", pronunciation: "Chair", example: "I sit on a chair.", exampleTranslation: "Saya duduk di kursi." },
    { id: "whiteboard", category: "classroom-objects", word: "Whiteboard", translation: "Papan tulis putih", image: "assets/images/vocabulary/classroom-objects/whiteboard.webp", pronunciation: "Whiteboard", example: "The teacher writes on the whiteboard.", exampleTranslation: "Guru menulis di papan tulis putih." },
    { id: "marker", category: "classroom-objects", word: "Marker", translation: "Spidol", image: "assets/images/vocabulary/classroom-objects/marker.webp", pronunciation: "Marker", example: "I use a marker.", exampleTranslation: "Saya menggunakan spidol." },
    { id: "chalk", category: "classroom-objects", word: "Chalk", translation: "Kapur", image: "assets/images/vocabulary/classroom-objects/chalk.webp", pronunciation: "Chalk", example: "The teacher uses chalk.", exampleTranslation: "Guru menggunakan kapur." },
    { id: "pencil-case", category: "classroom-objects", word: "Pencil case", translation: "Tempat pensil", image: "assets/images/vocabulary/classroom-objects/pencil-case.webp", pronunciation: "Pencil case", example: "My pencil case is red.", exampleTranslation: "Tempat pensil saya berwarna merah." },
    { id: "scissors", category: "classroom-objects", word: "Scissors", translation: "Gunting", image: "assets/images/vocabulary/classroom-objects/scissors.webp", pronunciation: "Scissors", example: "I cut paper with scissors.", exampleTranslation: "Saya memotong kertas dengan gunting." },
    { id: "glue", category: "classroom-objects", word: "Glue", translation: "Lem", image: "assets/images/vocabulary/classroom-objects/glue.webp", pronunciation: "Glue", example: "I use glue for my craft.", exampleTranslation: "Saya menggunakan lem untuk kerajinan." },
    { id: "paper", category: "classroom-objects", word: "Paper", translation: "Kertas", image: "assets/images/vocabulary/classroom-objects/paper.webp", pronunciation: "Paper", example: "I draw on paper.", exampleTranslation: "Saya menggambar di kertas." },
    { id: "crayon", category: "classroom-objects", word: "Crayon", translation: "Krayon", image: "assets/images/vocabulary/classroom-objects/crayon.webp", pronunciation: "Crayon", example: "I color with a crayon.", exampleTranslation: "Saya mewarnai dengan krayon." },
    { id: "clock", category: "classroom-objects", word: "Clock", translation: "Jam dinding", image: "assets/images/vocabulary/classroom-objects/clock.webp", pronunciation: "Clock", example: "The clock is on the wall.", exampleTranslation: "Jam ada di dinding." },
    { id: "backpack", category: "classroom-objects", word: "Backpack", translation: "Ransel", image: "assets/images/vocabulary/classroom-objects/backpack.webp", pronunciation: "Backpack", example: "I put my books in my backpack.", exampleTranslation: "Saya memasukkan buku ke dalam ransel saya." },
    { id: "wake-up", category: "daily-actions", word: "Wake up", translation: "Bangun tidur", image: "assets/images/vocabulary/daily-actions/wake-up.webp", pronunciation: "Wake up", example: "I wake up early.", exampleTranslation: "Saya bangun pagi." },
    { id: "brush", category: "daily-actions", word: "Brush", translation: "Menyikat", image: "assets/images/vocabulary/daily-actions/brush.webp", pronunciation: "Brush", example: "I brush my teeth.", exampleTranslation: "Saya menyikat gigi." },
    { id: "wash", category: "daily-actions", word: "Wash", translation: "Mencuci", image: "assets/images/vocabulary/daily-actions/wash.webp", pronunciation: "Wash", example: "I wash my face.", exampleTranslation: "Saya mencuci muka." },
    { id: "get-dressed", category: "daily-actions", word: "Get dressed", translation: "Berpakaian", image: "assets/images/vocabulary/daily-actions/get-dressed.webp", pronunciation: "Get dressed", example: "I get dressed.", exampleTranslation: "Saya berpakaian." },
    { id: "eat", category: "daily-actions", word: "Eat", translation: "Makan", image: "assets/images/vocabulary/daily-actions/eat.webp", pronunciation: "Eat", example: "I eat rice.", exampleTranslation: "Saya makan nasi." },
    { id: "drink", category: "daily-actions", word: "Drink", translation: "Minum", image: "assets/images/vocabulary/daily-actions/drink.webp", pronunciation: "Drink", example: "I drink water.", exampleTranslation: "Saya minum air." },
    { id: "cook", category: "daily-actions", word: "Cook", translation: "Memasak", image: "assets/images/vocabulary/daily-actions/cook.webp", pronunciation: "Cook", example: "I cook dinner.", exampleTranslation: "Saya memasak makan malam." },
    { id: "sleep", category: "daily-actions", word: "Sleep", translation: "Tidur", image: "assets/images/vocabulary/daily-actions/sleep.webp", pronunciation: "Sleep", example: "I sleep at night.", exampleTranslation: "Saya tidur pada malam hari." },
    { id: "read", category: "daily-actions", word: "Read", translation: "Membaca", image: "assets/images/vocabulary/daily-actions/read.webp", pronunciation: "Read", example: "I read a book.", exampleTranslation: "Saya membaca buku." },
    { id: "write", category: "daily-actions", word: "Write", translation: "Menulis", image: "assets/images/vocabulary/daily-actions/write.webp", pronunciation: "Write", example: "I write in my notebook.", exampleTranslation: "Saya menulis di buku catatan." },
    { id: "study", category: "daily-actions", word: "Study", translation: "Belajar", image: "assets/images/vocabulary/daily-actions/study.webp", pronunciation: "Study", example: "I study English.", exampleTranslation: "Saya belajar bahasa Inggris." },
    { id: "talk", category: "daily-actions", word: "Talk", translation: "Berbicara / Mengobrol", image: "assets/images/vocabulary/daily-actions/talk.webp", pronunciation: "Talk", example: "I talk to my friend.", exampleTranslation: "Saya berbicara dengan teman saya." },
    { id: "walk", category: "daily-actions", word: "Walk", translation: "Berjalan", image: "assets/images/vocabulary/daily-actions/walk.webp", pronunciation: "Walk", example: "I walk to school.", exampleTranslation: "Saya berjalan ke sekolah." },
    { id: "run", category: "daily-actions", word: "Run", translation: "Berlari", image: "assets/images/vocabulary/daily-actions/run.webp", pronunciation: "Run", example: "I run in the park.", exampleTranslation: "Saya berlari di taman." },
    { id: "play", category: "daily-actions", word: "Play", translation: "Bermain", image: "assets/images/vocabulary/daily-actions/play.webp", pronunciation: "Play", example: "I play football.", exampleTranslation: "Saya bermain sepak bola." },
    { id: "listen", category: "daily-actions", word: "Listen", translation: "Mendengarkan", image: "assets/images/vocabulary/daily-actions/listen.webp", pronunciation: "Listen", example: "I listen to music.", exampleTranslation: "Saya mendengarkan musik." },
    { id: "watch", category: "daily-actions", word: "Watch", translation: "Menonton", image: "assets/images/vocabulary/daily-actions/watch.webp", pronunciation: "Watch", example: "I watch television.", exampleTranslation: "Saya menonton televisi." },
    { id: "clean", category: "daily-actions", word: "Clean", translation: "Membersihkan", image: "assets/images/vocabulary/daily-actions/clean.webp", pronunciation: "Clean", example: "I clean my room.", exampleTranslation: "Saya membersihkan kamar saya." },
    { id: "go", category: "daily-actions", word: "Go", translation: "Pergi", image: "assets/images/vocabulary/daily-actions/go.webp", pronunciation: "Go", example: "I go to school.", exampleTranslation: "Saya pergi ke sekolah." },
    { id: "sing", category: "daily-actions", word: "Sing", translation: "Bernyanyi", image: "assets/images/vocabulary/daily-actions/sing.webp", pronunciation: "Sing", example: "I sing a song.", exampleTranslation: "Saya menyanyikan sebuah lagu." },
    { id: "cat", category: "animals", word: "Cat", translation: "Kucing", image: "assets/images/vocabulary/animals/cat.webp", pronunciation: "Cat" },
    { id: "dog", category: "animals", word: "Dog", translation: "Anjing", image: "assets/images/vocabulary/animals/dog.webp", pronunciation: "Dog" },
    { id: "rabbit", category: "animals", word: "Rabbit", translation: "Kelinci", image: "assets/images/vocabulary/animals/rabbit.webp", pronunciation: "Rabbit" },
    { id: "bird", category: "animals", word: "Bird", translation: "Burung", image: "assets/images/vocabulary/animals/bird.webp", pronunciation: "Bird" },
    { id: "fish", category: "animals", word: "Fish", translation: "Ikan", image: "assets/images/vocabulary/animals/fish.webp", pronunciation: "Fish" },
    { id: "chicken", category: "animals", word: "Chicken", translation: "Ayam", image: "assets/images/vocabulary/animals/chicken.webp", pronunciation: "Chicken" },
    { id: "duck", category: "animals", word: "Duck", translation: "Bebek", image: "assets/images/vocabulary/animals/duck.webp", pronunciation: "Duck" },
    { id: "cow", category: "animals", word: "Cow", translation: "Sapi", image: "assets/images/vocabulary/animals/cow.webp", pronunciation: "Cow" },
    { id: "goat", category: "animals", word: "Goat", translation: "Kambing", image: "assets/images/vocabulary/animals/goat.webp", pronunciation: "Goat" },
    { id: "horse", category: "animals", word: "Horse", translation: "Kuda", image: "assets/images/vocabulary/animals/horse.webp", pronunciation: "Horse" },
    { id: "sheep", category: "animals", word: "Sheep", translation: "Domba", image: "assets/images/vocabulary/animals/sheep.webp", pronunciation: "Sheep" },
    { id: "elephant", category: "animals", word: "Elephant", translation: "Gajah", image: "assets/images/vocabulary/animals/elephant.webp", pronunciation: "Elephant" },
    { id: "lion", category: "animals", word: "Lion", translation: "Singa", image: "assets/images/vocabulary/animals/lion.webp", pronunciation: "Lion" },
    { id: "tiger", category: "animals", word: "Tiger", translation: "Harimau", image: "assets/images/vocabulary/animals/tiger.webp", pronunciation: "Tiger" },
    { id: "monkey", category: "animals", word: "Monkey", translation: "Monyet", image: "assets/images/vocabulary/animals/monkey.webp", pronunciation: "Monkey" },
    { id: "giraffe", category: "animals", word: "Giraffe", translation: "Jerapah", image: "assets/images/vocabulary/animals/giraffe.webp", pronunciation: "Giraffe" },
    { id: "zebra", category: "animals", word: "Zebra", translation: "Zebra", image: "assets/images/vocabulary/animals/zebra.webp", pronunciation: "Zebra" },
    { id: "bear", category: "animals", word: "Bear", translation: "Beruang", image: "assets/images/vocabulary/animals/bear.webp", pronunciation: "Bear" },
    { id: "snake", category: "animals", word: "Snake", translation: "Ular", image: "assets/images/vocabulary/animals/snake.webp", pronunciation: "Snake" },
    { id: "butterfly", category: "animals", word: "Butterfly", translation: "Kupu-kupu", image: "assets/images/vocabulary/animals/butterfly.webp", pronunciation: "Butterfly" },    
    { id: "apple", category: "fruits", word: "Apple", translation: "Apel", image: "assets/images/vocabulary/fruits/apple.webp", pronunciation: "Apple" },
    { id: "banana", category: "fruits", word: "Banana", translation: "Pisang", image: "assets/images/vocabulary/fruits/banana.webp", pronunciation: "Banana" },
    { id: "orange", category: "fruits", word: "Orange", translation: "Jeruk", image: "assets/images/vocabulary/fruits/orange.webp", pronunciation: "Orange" },
    { id: "mango", category: "fruits", word: "Mango", translation: "Mangga", image: "assets/images/vocabulary/fruits/mango.webp", pronunciation: "Mango" },
    { id: "grapes", category: "fruits", word: "Grapes", translation: "Anggur", image: "assets/images/vocabulary/fruits/grapes.webp", pronunciation: "Grapes" },
    { id: "watermelon", category: "fruits", word: "Watermelon", translation: "Semangka", image: "assets/images/vocabulary/fruits/watermelon.webp", pronunciation: "Watermelon" },
    { id: "pineapple", category: "fruits", word: "Pineapple", translation: "Nanas", image: "assets/images/vocabulary/fruits/pineapple.webp", pronunciation: "Pineapple" },
    { id: "strawberry", category: "fruits", word: "Strawberry", translation: "Stroberi", image: "assets/images/vocabulary/fruits/strawberry.webp", pronunciation: "Strawberry" },
    { id: "papaya", category: "fruits", word: "Papaya", translation: "Pepaya", image: "assets/images/vocabulary/fruits/papaya.webp", pronunciation: "Papaya" },
    { id: "avocado", category: "fruits", word: "Avocado", translation: "Alpukat", image: "assets/images/vocabulary/fruits/avocado.webp", pronunciation: "Avocado" },
    { id: "coconut", category: "fruits", word: "Coconut", translation: "Kelapa", image: "assets/images/vocabulary/fruits/coconut.webp", pronunciation: "Coconut" },
    { id: "lemon", category: "fruits", word: "Lemon", translation: "Lemon", image: "assets/images/vocabulary/fruits/lemon.webp", pronunciation: "Lemon" },
    { id: "pear", category: "fruits", word: "Pear", translation: "Pir", image: "assets/images/vocabulary/fruits/pear.webp", pronunciation: "Pear" },
    { id: "guava", category: "fruits", word: "Guava", translation: "Jambu biji", image: "assets/images/vocabulary/fruits/guava.webp", pronunciation: "Guava" },
    { id: "dragon-fruit", category: "fruits", word: "Dragon fruit", translation: "Buah naga", image: "assets/images/vocabulary/fruits/dragon-fruit.webp", pronunciation: "Dragon fruit" },
    { id: "rambutan", category: "fruits", word: "Rambutan", translation: "Rambutan", image: "assets/images/vocabulary/fruits/rambutan.webp", pronunciation: "Rambutan" },
    { id: "durian", category: "fruits", word: "Durian", translation: "Durian", image: "assets/images/vocabulary/fruits/durian.webp", pronunciation: "Durian" },
    { id: "melon", category: "fruits", word: "Melon", translation: "Melon", image: "assets/images/vocabulary/fruits/melon.webp", pronunciation: "Melon" },
    { id: "cherry", category: "fruits", word: "Cherry", translation: "Ceri", image: "assets/images/vocabulary/fruits/cherry.webp", pronunciation: "Cherry" },
    { id: "peach", category: "fruits", word: "Peach", translation: "Persik", image: "assets/images/vocabulary/fruits/peach.webp", pronunciation: "Peach" }
  ]),

  getById(id) {
    return this.items.find((item) => item.id === id);
  },

  getByCategory(categoryId) {
    return this.items.filter((item) => item.category === categoryId);
  },

  getCategory(categoryId) {
    return this.categories.find((category) => category.id === categoryId);
  },

  search(query, categoryId = "all") {
    const normalized = query.trim().toLowerCase();
    return this.items.filter((item) => {
      const matchesCategory = categoryId === "all" || item.category === categoryId;
      const matchesSearch = !normalized ||
        item.word.toLowerCase().includes(normalized) ||
        item.translation.toLowerCase().includes(normalized) ||
        item.id.includes(normalized);
      return matchesCategory && matchesSearch;
    });
  }
});
