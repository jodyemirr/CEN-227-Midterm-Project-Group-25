// Form elemanlarına erişir.
const bookForm = document.getElementById("bookForm");
const message = document.getElementById("message");
const yearInput = document.getElementById("year");

// Yayın yılı için üst sınır belirler.
yearInput.max = new Date().getFullYear();

// Kitap ekleme formunu yönetir.
bookForm.addEventListener("submit", function (event) {

    // Sayfanın yenilenmesini engeller.
    event.preventDefault();

    // Formdaki bilgileri alır.
    const formData = new FormData(bookForm); 

    // Yeni kitap nesnesi oluşturur.
    const newBook = {
        title: formData.get("title").trim(),
        author: formData.get("author").trim(),
        year: Number(formData.get("year")),
        genre: formData.get("genre"),
        pageCount: Number(formData.get("pageCount")),
        status: formData.get("status"),
        description: formData.get("description").trim(),
        coverImage: formData.get("coverImage").trim()
    };

    // Kitap adı ve yazarı doğrular.
    if (newBook.title === "" || newBook.author === "") {
        alert("Please enter a valid book title and author.");
        return;
    }

    // Yeni kitabı kaydeder.
    if (newBook.title.includes("<") || newBook.title.includes(">")) {
        alert("Book titles cannot contain < or >.");
    return;
    }

    addBook(newBook);

    // Başarı mesajını gösterir.
    message.textContent = "Book added successfully.";
    bookForm.reset();

    // Kullanıcıyı katalog sayfasına yönlendirir.
    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);
});