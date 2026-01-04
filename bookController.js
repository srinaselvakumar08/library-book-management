const Book = require("../models/bookModel");

async function readAllBooks() {
    try {
        const books = await Book.find();

        if (books.length === 0) {
            console.log("No books found in the library");
            return;
        }

        console.log(" All Books in Library:");
        books.forEach(book => {
            console.log(
                `ID: ${book.bookId}, Title: ${book.title}, Author: ${book.author}, Category: ${book.category}, Year: ${book.publishedYear}, Copies: ${book.availableCopies}`
            );
        });
    } catch (err) {
        console.error("Error reading books:", err.message);
    }
}

module.exports = readAllBooks;