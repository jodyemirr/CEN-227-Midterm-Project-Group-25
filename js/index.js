// Kitapları katalogda listeler.
function renderBooks(booksArray) {

    // Kitap bulunamadığında mesaj gönderir.
    if (!booksArray || booksArray.length === 0) {
        bookContainer.innerHTML = '<p>No books match your search criteria.</p>';
        return;
    }

    const html = booksArray.map(book => {
        
        // Kapak yoksa varsayılan görseli kullanır.
        const cover = book.coverImage || 'images/default-book.jpg';

        return `
            <div class="book-card">
                <img src="${cover}" alt="${book.title}">
                <div>
                    <h3>${book.title}</h3>
                    <p><strong>Author:</strong> ${book.author}</p>
                    <p><strong>Genre:</strong> ${book.genre}</p>
                    <a href="detail.html?id=${book.id}">View Details</a>
                </div>
            </div>
        `;
    }).join('');

    bookContainer.innerHTML = html;
}

// HTML elemanlarına erişir.
const bookContainer = document.getElementById("bookContainer");

const searchInput = document.getElementById("searchInput");
const genreSelect = document.getElementById("genreSelect");

// Kitapları ada yazara ve kategoriye göre filtreler.
function filterBooks() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedGenre = genreSelect.value;

    const allbooks = getBooks();

    const filteredBooks = allbooks.filter(book => {
        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesGenre =
            selectedGenre === "all" ||
            book.genre === selectedGenre;

        return matchesSearch && matchesGenre;
    });

    renderBooks(filteredBooks);
}

// Sayfa açıldığında tüm kitapları listeler.
renderBooks(getBooks());

// Arama ve kategori değişikliklerini günceller.
searchInput.addEventListener("input", filterBooks);
genreSelect.addEventListener("change", filterBooks);