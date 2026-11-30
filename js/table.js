// Tablo ve filtreleme elemanlarına erişir.
const bookTableBody = document.getElementById("bookTableBody");
const searchInput = document.getElementById("searchInput");
const genreSelect = document.getElementById("genreSelect");

// Kitapları tabloya yerleştirir.
function renderTable(booksArray) {

    // Kitap bulunamadığında mesaj gösterir.
    if (!booksArray || booksArray.length === 0) {
        bookTableBody.innerHTML = `
            <tr>
                <td colspan="8">
                    No books match your search criteria.
                </td>
            </tr>
        `;
        return;
    }

    const html = booksArray.map(book => {

        // Varsayılan kitap görselini ayarlar.
        const cover = book.coverImage || 'images/default-book.jpg';

        return `
            <tr>
                <td>
                    <img
                        src="${cover}"
                        alt="${book.title}"
                        class="table-book-cover">
                </td>

                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.genre}</td>
                <td>${book.pageCount}</td>
                <td>${book.status}</td>
                <td>${book.rating ? book.rating + "/5" : "Not Rated"}</td>
                <td>
                    <a href="detail.html?id=${book.id}">
                        View Details
                    </a>
                </td>
            </tr>
        `;

    }).join('');

    bookTableBody.innerHTML = html;
}

// Kitapları arama ve kategoriye göre filtreler.
function filterBooks() {

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedGenre = genreSelect.value;
    const allBooks = getBooks();
    const filteredBooks = allBooks.filter(book => {

        const matchesSearch =
            book.title.toLowerCase().includes(searchText) ||
            book.author.toLowerCase().includes(searchText);

        const matchesGenre =
            selectedGenre === "all" ||
            book.genre === selectedGenre;

        return matchesSearch && matchesGenre;

    });

    renderTable(filteredBooks);
}

// Arama ve filtreleme olaylarını günceller.
searchInput.addEventListener("input", filterBooks);
genreSelect.addEventListener("change", filterBooks);

// Sayfa açıldığında tüm kitapları gösterir.
renderTable(getBooks());
