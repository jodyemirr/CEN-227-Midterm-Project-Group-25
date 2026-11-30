const bookTableBody = document.getElementById("bookTableBody");
const searchInput = document.getElementById("searchInput");
const genreSelect = document.getElementById("genreSelect");


// Kitapları tablonun içinde gösterir
function renderTable(booksArray) {

    if (!booksArray || booksArray.length === 0) {
        bookTableBody.innerHTML = `
            <tr>
                <td colspan="5">
                    Aradığınız kriterlere uygun kitap bulunamadı.
                </td>
            </tr>
        `;
        return;
    }

    const html = booksArray.map(book => {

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
                        Detayları Gör
                    </a>
                </td>
            </tr>
        `;

    }).join('');

    bookTableBody.innerHTML = html;
}


// Arama ve kategori filtreleme
function filterBooks() {

    const searchText = searchInput.value.toLowerCase();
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

searchInput.addEventListener("input", filterBooks);
genreSelect.addEventListener("change", filterBooks);


// Sayfa yüklenince tüm kitapları göster
renderTable(getBooks());
