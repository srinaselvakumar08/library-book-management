const Book = require("../models/bookModel");

async function readBooks() {
    try {
        // READ all books sorted by bookId
        const books = await Book.find().sort({ bookId: 1 });

        if (books.length === 0) {
            console.log("No books found in the library.");
            return;
        }

        console.log(" All Books in Library:");
        books.forEach(book => {
            // fallback if bookId is missing
            const id = book.bookId || "N/A";
            console.log(`ID: ${id}, Title: ${book.title}, Author: ${book.author}, Category: ${book.category}, Year: ${book.publishedYear}, Copies: ${book.availableCopies}`);
        });
    } catch (err) {
        console.error("Error reading books:", err.message);
    }
}

module.exports = readBooks;