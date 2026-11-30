// URL üzerinden kitap ID'sini alır.
const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

// seçilen kitabı getirir
const book = getBookById(bookId);

// Kitabın varlığını kontrol eder.
if (!book) {
    document.getElementById("bookDetail").textContent =
        "Book Not Found.";
}
else {
    // Kitap bilgilerini ekrana aktarır.
    document.getElementById("bookTitle").textContent = book.title;
    document.getElementById("bookAuthor").textContent = book.author;
    document.getElementById("bookYear").textContent = book.year;
    document.getElementById("bookGenre").textContent = book.genre;
    document.getElementById("bookPageCount").textContent = book.pageCount;
    document.getElementById("bookStatus").textContent = book.status;
    document.getElementById("bookDescription").textContent = book.description;

    // Kitap kapağını ayarlar.
    document.getElementById("bookCover").src =
        book.coverImage || "images/default-book.jpg";

    // Kayıtlı puan ve incelemeyi getirir.
    document.getElementById("rating").value = book.rating || "";
    document.getElementById("review").value = book.review || "";

    // İnceleme formunun gönderilmesini yönetir.
    const reviewForm = document.getElementById("reviewForm");

    reviewForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Formdaki puan ve inceleme bilgilerini alır.
        const rating = Number(document.getElementById("rating").value);
        const review = document.getElementById("review").value.trim();

        // Puanın geçerliliğini kontrol eder.
        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            alert("Please select a valid rating.");
            return;
        }
        
        // İnceleme metninin boş olup olmadığını kontrol eder.
        if (review === "") {
            alert("Please enter a valid review.");
            return;
        }

        // Puan ve incelemeyi kaydeder.
        const isUpdated = updateBook(bookId, {
            rating: rating,
            review: review
        });

        // Kayıt sonucunu kullanıcıya bildirir.
        if (isUpdated) {
            alert("Review saved successfully!");
        }
        else {
            alert("Book not found.");
        }
    });
}