# DHTML — Book Library App

## Contents

| # | Step |
|---|------|
| 1 | [HTML Skeleton](#step-1--html-skeleton) |
| 2 | [Connect JS and Verify](#step-2--connect-js-and-verify) |
| 3 | [Read Form Values](#step-3--read-form-values) |
| 4 | [Book Object + books Array](#step-4--book-object--books-array) |
| 5 | [printBooks()](#step-5--printbooks) |
| 6 | [validateForm()](#step-6--validateform) |
| 7 | [localStorage](#step-7--localstorage) |
| 8 | [printBooksTable()](#step-8--printbookstable) |
| 9 | [Delete & Update](#step-9--delete--update) |
| 10 | [Dynamic Navigation Menu](#step-10--dynamic-navigation-menu) |
| 11 | [Genre Display with Set](#step-11--genre-display-with-set) |
| — | [Final Picture](#final-picture--how-everything-connects) |

---

## Step 1 — HTML Skeleton

First, sketch out the structure in `index.html`. We need a **form** to add books and two **display areas**: one for cards and one for a table.

```html
<body>
    <form id="bookForm" onsubmit="addBook(event)">
        <input type="text"   id="title"  placeholder="Title...">
        <input type="text"   id="author" placeholder="Author...">
        <input type="number" id="price"  placeholder="Price...">
        <select id="genre">
            <option value="" disabled selected>Select Genre...</option>
            <option value="fiction">Fiction</option>
            <option value="non-fiction">Non-Fiction</option>
            <option value="mystery">Mystery</option>
            <option value="fantasy">Fantasy</option>
            <option value="science-fiction">Science Fiction</option>
            <option value="biography">Biography</option>
            <option value="history">History</option>
            <option value="romance">Romance</option>
            <option value="thriller">Thriller</option>
        </select>
        <input type="text" id="imgUrl" placeholder="Image URL...">
        <button>Add Book</button>
    </form>

    <div id="booksContainer"></div>
    <div id="booksTable"></div>
</body>
```

`onsubmit="addBook(event)"` on the form means: when the user submits, call our JavaScript function `addBook` and pass the event to it.

---

## Step 2 — Connect JS and Verify

Link `app.js` in the `<head>` using `defer` (this makes sure the script runs after the HTML is ready):

```html
<script defer src="app.js"></script>
```

In `app.js`, select all the elements we'll need. `querySelector` finds an element by its CSS selector:

```js
const bookTitle   = document.querySelector('#title');
const bookAuthor  = document.querySelector('#author');
const bookPrice   = document.querySelector('#price');
const bookGenre   = document.querySelector('#genre');
const bookImg     = document.querySelector('#imgUrl');

const bookForm       = document.querySelector('#bookForm');
const booksContainer = document.querySelector('#booksContainer');
const booksTable     = document.querySelector('#booksTable');
```

> **Check:** Add `console.log('connected')` at the top of `app.js`, open the browser console — you should see it printed.

---

## Step 3 — Read Form Values

Create the `addBook` function. `event.preventDefault()` stops the page from reloading (the default browser behavior on form submit). Then read and log the values to confirm they come through:

```js
function addBook(event) {
    event.preventDefault();

    const title  = bookTitle.value.trim();
    const author = bookAuthor.value.trim();
    const price  = +bookPrice.value;        // '+' converts the string to a number
    const genre  = bookGenre.value;
    const imgUrl = bookImg.value.trim();

    console.log(title, author, price, genre, imgUrl);
}
```

> **Check:** Fill out the form, click "Add Book", and check the console — you should see the values you typed.

---

## Step 4 — Book Object + books Array

We need somewhere to store all the books. We use an **array**. Each book is an **object**:

```js
let books = [];
```

Inside `addBook`, build the book object and add it to the array. After adding, clear the form with `reset()`:

```js
function addBook(event) {
    event.preventDefault();

    const book = {
        title:  bookTitle.value.trim(),
        author: bookAuthor.value.trim(),
        price:  +bookPrice.value,
        genre:  bookGenre.value,
        imgUrl: bookImg.value.trim(),
    };

    books.push(book);  // add the new book to the array
    bookForm.reset();  // clear the form fields
    console.log(books);
}
```

> **Check:** Add a few books and watch the `books` array grow in the console.

---

## Step 5 — printBooks()

Now let's display the books on the page. The idea:
1. Start with an empty string `html`
2. Loop through `books` and keep adding card HTML to the string using **template literals** (backtick strings that can contain `${}` expressions)
3. Set `innerHTML` to inject all the cards at once

Before writing the function, sketch the card structure in HTML to get the styles right:

```html
<!-- temporary, just to design — delete this after -->
<div id="booksContainer">
    <div class="book">
        <div class="imageContainer">
            <img src="https://edit.org/images/cat/book-covers-big-2019101610.jpg" alt="book">
        </div>
        <div class="bookInfo">
            <h3>Title</h3>
            <p>Author: Name</p>
            <p>Price: 20$</p>
            <p>Genre: Fiction</p>
        </div>
    </div>
</div>
```

Once the card looks good, delete it from HTML and move it into JavaScript:

```js
function printBooks() {
    let html = '';

    for (let i = 0; i < books.length; i++) {
        html += `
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
            </div>
        `;
    }

    booksContainer.innerHTML = html;
}
```

Call `printBooks()` at the end of `addBook()`:

```js
function addBook(event) {
    // ...
    books.push(book);
    bookForm.reset();
    printBooks(); // <-- add this
}
```

> **Check:** Add a book — a card should appear on the page.

---

## Step 6 — validateForm()

Before adding a book, we should make sure all fields are filled in correctly. We write a separate function that returns `true` if everything is valid, or `false` (and shows an alert) if something is wrong:

```js
function validateForm() {
    if (bookTitle.value.trim() === '') {
        alert('Title is required');
        bookTitle.focus();  // moves the cursor to the empty field
        return false;
    }
    if (bookAuthor.value.trim() === '') {
        alert('Author is required');
        bookAuthor.focus();
        return false;
    }
    if (bookPrice.value.trim() === '' || isNaN(bookPrice.value) || +bookPrice.value <= 0) {
        alert('Price must be a positive number');
        bookPrice.focus();
        return false;
    }
    if (bookGenre.value.trim() === '') {
        alert('Genre is required');
        bookGenre.focus();
        return false;
    }
    if (bookImg.value.trim() === '') {
        alert('Image URL is required');
        bookImg.focus();
        return false;
    }
    return true;
}
```

Call it at the very top of `addBook()`. If validation fails, we stop immediately with `return`:

```js
function addBook(event) {
    event.preventDefault();
    if (!validateForm()) return; // stop here if any field is invalid

    const book = { ... };
    // ...
}
```

> **Check:** Try submitting with missing fields — you should see an alert and the cursor should jump to the problem field.

---

## Step 7 — localStorage

Right now books disappear on refresh because they only live in the `books` array in memory. `localStorage` lets us save data in the browser so it survives a page reload.

**Save** books after every change:

```js
function saveBooksToLocalStorage() {
    localStorage.setItem('booksStorage', JSON.stringify(books));
    //                    ^ key name       ^ convert array to a JSON string
}
```

**Load** books when the page opens. We also need to add `onload="loadBooks()"` to the `<body>` tag in HTML:

```html
<body onload="loadBooks()">
```

```js
function loadBooks() {
    const json = localStorage.getItem('booksStorage');

    if (!json) return;  // nothing saved yet — do nothing

    books = JSON.parse(json);  // convert JSON string back into an array

    printBooks();
    printBooksTable();
}
```

Call `saveBooksToLocalStorage()` in `addBook()` after pushing the new book:

```js
function addBook(event) {
    // ...
    books.push(book);
    bookForm.reset();
    saveBooksToLocalStorage(); // <-- add this
    printBooks();
    printBooksTable();
}
```

> **Check:** Add books, refresh the page — they should still be there.

---

## Step 8 — printBooksTable()

In addition to cards, we display books in a table. We use `forEach` here as an alternative to a `for` loop:

```js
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
        html += `
            <tr>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.price}$</td>
                <td>${book.genre}</td>
                <td><img src="${book.imgUrl}" alt="${book.title}" class="tableImg"></td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
    `;

    booksTable.innerHTML = html;
}
```

Call `printBooksTable()` wherever you call `printBooks()`.

---

## Step 9 — Delete & Update

### Add buttons to each card

Inside `printBooks()`, add a `div` with two buttons to each card. We pass the index `i` so each button knows which book it belongs to:

```js
// inside the loop in printBooks():
html += `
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
`;
```

First, just log the index to confirm the buttons are wired up correctly:

```js
function deleteBook(index) {
    console.log('Delete at index:', index);
}

function updateBook(index) {
    console.log('Update at index:', index);
}
```

Then write the real logic:

### deleteBook

Ask for confirmation, then remove the book from the array using `splice`, save, and re-render:

```js
function deleteBook(index) {
    const ok = confirm('Are you sure you want to delete this book?');
    if (!ok) return;

    books.splice(index, 1);  // remove 1 element at position 'index'
    saveBooksToLocalStorage();

    printBooks();
    printBooksTable();
}
```

### updateBook

Fill the form with the existing book's data, then remove it from the array. When the user edits and submits the form, a fresh updated entry is added:

```js
function updateBook(index) {
    const book = books[index];

    bookTitle.value  = book.title;
    bookAuthor.value = book.author;
    bookPrice.value  = book.price;
    bookGenre.value  = book.genre;
    bookImg.value    = book.imgUrl;

    books.splice(index, 1);  // remove the old version
    saveBooksToLocalStorage();
}
```

> **Check:** Delete a book — confirm dialog appears and the book disappears. Click Update — the form fills with that book's data, submitting replaces it.
>
> **Note:** After clicking Update the book is immediately removed from storage. If you refresh the page or navigate away before re-submitting the form, the book will be lost. This is a known trade-off of the "remove → re-add" pattern.

---

## Step 10 — Dynamic Navigation Menu

Instead of writing the same `<nav>` HTML on every page manually, we generate it once in JavaScript. This way, if we add a new page, we only update one place.

Add a `<nav>` placeholder to **both** `index.html` and `about.html`:

```html
<nav id="menu"></nav>
```

In `app.js`, write the `drawMenu()` function. The `if (!menu) return` guard prevents an error if the element doesn't exist on a particular page:

```js
function drawMenu() {
    const menu = document.querySelector('#menu');
    if (!menu) return;

    menu.innerHTML = `
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About</a></li>
        </ul>
    `;
}
```

Call it once at the very bottom of `app.js`:

```js
drawMenu();
```

> **Check:** Navigation links should appear on both pages and clicking them should navigate between them.

---

## Step 11 — Genre Display with Set

We want to show all genres currently in the library, **without duplicates**. A `Set` is a collection that automatically ignores repeated values.

First, add a container for the genre list to `index.html`:

```html
<div id="genreDisplay"></div>
```

Then write the function:

```js
function updateGenreDisplay() {
    const genreSet = new Set();

    for (let i = 0; i < books.length; i++) {
        genreSet.add(books[i].genre);  // if a genre is already there, it won't be added twice
    }

    let html = '<h2>Genres:</h2>';
    for (const genre of genreSet) {
        html += `<span>${genre}</span>`;
    }

    document.querySelector('#genreDisplay').innerHTML = html;
}
```

Call `updateGenreDisplay()` from `addBook()`, `deleteBook()`, and `loadBooks()` so the list always stays up to date.

> **Check:** Add multiple books with the same genre — it should appear only once in the genre list.

---

## Final Picture — How Everything Connects

```
page opens → loadBooks()
                 ├── printBooks()
                 ├── printBooksTable()
                 └── updateGenreDisplay()

form submit → addBook()
                 ├── validateForm()        → stops early if invalid
                 ├── books.push(book)
                 ├── saveBooksToLocalStorage()
                 ├── printBooks()
                 ├── printBooksTable()
                 └── updateGenreDisplay()

Delete button → deleteBook(index)
                 ├── confirm dialog
                 ├── books.splice(index, 1)
                 ├── saveBooksToLocalStorage()
                 ├── printBooks()
                 ├── printBooksTable()
                 └── updateGenreDisplay()

Update button → updateBook(index)
                 ├── fill form with book data
                 └── books.splice(index, 1)  → re-submit adds the updated version

(runs once on startup) → drawMenu()
```
