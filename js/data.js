// Başlangıç kitap verileri.
const INITIAL_BOOKS = [
    {
        id: "b1a2c3-sample-1",
        title: "1984",
        author: "George Orwell",
        year: 1949,
        genre: "Dystopian",
        pageCount: 328,
        status: "Read",
        description: "A depiction of an authoritarian future where Big Brother watches everything",
        coverImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlUp28qO6dWpgmo8FcE6iDUJKyiCigtozP28jwsFg5Vw&s=10"
    },
    {
        id: "b1a2c3-sample-2",
        title: "The Alchemist",
        author: "Paulo Coelho",
        year: 1988,
        genre: "Philosophy",
        pageCount: 184,
        status: "Reading",
        description: "The story of Santiago, an Andalusian shepherd searching for his Personal Legend.",
        coverImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa66XTon3a6Wpr0yKWi3PaPOMjrzyraqOmF8imUiCx-Q&s=10"
    }
];

// Kayıtlı kitapları getirir.
function getBooks() {
    const data = localStorage.getItem('books');

    if (!data) {
        saveBooks(INITIAL_BOOKS);
        return INITIAL_BOOKS;
    }

    return JSON.parse(data);
}

// Kitapları LocalStorage'a kaydeder.
function saveBooks(books) {
    localStorage.setItem('books', JSON.stringify(books));
}

// ID ye göre kitap bulur.
function getBookById(id) {
    const books = getBooks();
    return books.find(book => book.id === id);
}

// Yeni kitap ekler.
function addBook(book) {
    const books = getBooks();

    const newBook = {
        ...book,
        id: crypto.randomUUID()
    };

    books.push(newBook);
    saveBooks(books);

    return newBook;
}

// ID ye göre kitap siler.
function deleteBook(id) {
    const books = getBooks();

    const updatedBooks = books.filter(book => book.id !== id);

    saveBooks(updatedBooks);
}

// Mevcut kitabın bilgilerini günceller.
function updateBook(id, updatedData) {
    const books = getBooks();

    const book = books.find(book => book.id === id);

    if(!book) {
        return false;
    }

    Object.assign(book, updatedData);
    
    saveBooks(books);

    return true;
}