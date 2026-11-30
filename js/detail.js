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

    document.getElementById("rating").value = book.rating || "";
    document.getElementById("review").value = book.review || "";

    const reviewForm = document.getElementById("reviewForm");

    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const rating = Number(document.getElementById("rating").value);
        const review = document.getElementById("review").value.trim();

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            alert("Please select a valid rating.");
            return;
        }
        
        if (review === "") {
            alert("Please enter a valid review.");
            return;
        }

        const isUpdated = updateBook(bookId, {
            rating: rating,
            review: review
        });

        if (isUpdated) {
            alert("Review saved successfully!");
        }
        else {
            alert("Book not found.");
        }
    });
}