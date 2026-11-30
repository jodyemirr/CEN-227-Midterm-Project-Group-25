const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

const book = getBookById(bookId);

if (!book) {
    document.getElementById("bookDetail").textContent =
        "Book Not Found.";
}
else {
    document.getElementById("bookTitle").textContent = book.title;
    document.getElementById("bookAuthor").textContent = book.author;
    document.getElementById("bookYear").textContent = book.year;
    document.getElementById("bookGenre").textContent = book.genre;
    document.getElementById("bookPageCount").textContent = book.pageCount;
    document.getElementById("bookStatus").textContent = book.status;
    document.getElementById("bookDescription").textContent = book.description;

    document.getElementById("bookCover").src =
        book.coverImage || "images/default-book.jpg";

    const reviewForm = document.getElementById("reviewForm");

    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const rating = Number(document.getElementById("rating").value);
        const review = document.getElementById("review").value.trim();

        console.log(rating);
        console.log(review);
    });
}