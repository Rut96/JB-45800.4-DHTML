let books = []
// const books = JSON.parse(localStorage.getItem('booksStorage')) || [];

// These elements exist only on index.html.
// On about.html they return null — but that's fine:
// none of the functions that use them are ever called there.
// (Same idea as the `if (!menu) return` guard in drawMenu.)
const bookTitle = document.querySelector('#title');
const bookAuthor = document.querySelector('#author');
const bookPrice = document.querySelector('#price');
const bookGenre = document.querySelector('#genre');
const bookImg = document.querySelector('#imgUrl');

const booksContainer = document.querySelector('#booksContainer');
const booksTable = document.querySelector('#booksTable');
const bookForm = document.querySelector('#bookForm');

// bookForm.addEventListener('submit', addBook);

// addBook
function addBook(event) {
    event.preventDefault();
    if (!validateForm()) return;

    const book = {
        title: bookTitle.value.trim(),
        author: bookAuthor.value.trim(),
        price: +bookPrice.value,
        genre: bookGenre.value,
        imgUrl: bookImg.value.trim(),
    }

    // add book to books array
    books.push(book);
    bookForm.reset();
    saveBooksToLocalStorage();
    
    // display books
    printBooks();
    printBooksTable();
    updateGenreDisplay();
}

// printBooks
function printBooks() {
    let html = '';
    for (let i = 0; i < books.length; i++) {
        html += 
        `
            <div class="book">
                <div class="imageContainer">
                    <img src="${books[i].imgUrl}" alt="${books[i].title}">
                </div>
                <div class="bookInfo">
                    <h3>${books[i].title}</h3>
                    <p>Author: ${books[i].author}</p>
                    <p>Price: ${books[i].price}$</p>
                    <p>Genre: ${books[i].genre}</p>
                </div>
                <div class="bookBtns">
                    <button onclick="deleteBook(${i})">Delete</button>
                    <button onclick="updateBook(${i})">Update</button>
                </div>
            </div>
        `
    }
    booksContainer.innerHTML = html;
}

function printBooksTable() {
    let html = `
    <table>
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Price</th>
                    <th>Genre</th>
                    <th>Image</th>
                </tr>
            </thead>
            <tbody>
    `;
    books.forEach(book => {
        html +=
        `
            <tr>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.price}$</td>
                <td>${book.genre}</td>
                <td><img src="${book.imgUrl}" alt="${book.title}" class="tableImg"></td>
            </tr>
        `
    })
    html += `
            </tbody>
        </table>
    `
    booksTable.innerHTML = html;
    // document.querySelector('#booksTable').innerHTML = html;
}

// validation
function validateForm() {
    if (bookTitle.value.trim() === ''){
        alert('Title is required');
        bookTitle.focus();
        return false;
    }
    if(bookAuthor.value.trim() === ''){
        alert('Author is required');
        bookAuthor.focus();
        return false;
    }
    if(bookPrice.value.trim() === '' || isNaN(bookPrice.value) || +bookPrice.value <= 0){
        alert('Price must be a positive number');
        bookPrice.focus();
        return false;
    }
    if(bookGenre.value.trim() === ''){
        alert('Genre is required');
        bookGenre.focus();
        return false;
    }
    if(bookImg.value.trim() === ''){
        alert('Image URL is required');
        bookImg.focus();
        return false;
    }
    return true;
}

// localStorage
function loadBooks() {
    const json = localStorage.getItem('booksStorage');

    // if no json - do nothing
    if (!json) return;

    // convert json into variable (obj array)
    books = JSON.parse(json);

    printBooks();
    printBooksTable();
    updateGenreDisplay();
}

function saveBooksToLocalStorage() {
    localStorage.setItem('booksStorage', JSON.stringify(books));
}

function deleteBook(index) {
    const ok = confirm('Are you sure you want to delete this book?');
    if(!ok) return;

    books.splice(index, 1);
    saveBooksToLocalStorage();

    printBooks();
    printBooksTable();
    updateGenreDisplay();
}

function updateBook(index) {
    const book = books[index];

    bookTitle.value = book.title;
    bookAuthor.value = book.author;
    bookPrice.value = book.price;
    bookGenre.value = book.genre;
    bookImg.value = book.imgUrl;

    books.splice(index, 1);
    saveBooksToLocalStorage();

}

function drawMenu() {
    const menu = document.querySelector('#menu');
    if(!menu) return;
    const html = `
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
        </ul>
    `
    menu.innerHTML = html;
}

function updateGenreDisplay() {
    const genreSet = new Set();
    for ( let i = 0; i < books.length; i++) {
        genreSet.add(books[i].genre);
    }
    let html = '<h2>Genres:</h2>';
    for ( const genre of genreSet) {
        html += `<span>${genre}</span>`;
    }
    document.querySelector('#genreDisplay').innerHTML = html;
}


// loadBooks();


drawMenu();