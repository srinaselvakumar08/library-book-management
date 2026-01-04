require("./database/db"); // your existing DB connection
const Book = require("./models/bookModel");

async function createBooks() {
    try {
        const books = [
            { bookId: 1, title: "Atomic Habits", author: "James Clear", category: "Self Help", publishedYear: 2018, availableCopies: 5 },
            { bookId: 2, title: "Deep Work", author: "Cal Newport", category: "Productivity", publishedYear: 2016, availableCopies: 3 },
            { bookId: 3, title: "Clean Code", author: "Robert Martin", category: "Programming", publishedYear: 2008, availableCopies: 4 },
            { bookId: 4, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", publishedYear: 2014, availableCopies: 6 },
            { bookId: 5, title: "Ikigai", author: "Hector Garcia", category: "Self Help", publishedYear: 2016, availableCopies: 2 },
            { bookId: 6, title: "You Can Win", author: "Shiv Khera", category: "Motivation", publishedYear: 2017, availableCopies: 7 },
            { bookId: 7, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Finance", publishedYear: 2015, availableCopies: 1 },
            { bookId: 8, title: "The 7 Habits", author: "Stephen Covey", category: "Self Help", publishedYear: 1989, availableCopies: 4 },
            { bookId: 9, title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Programming", publishedYear: 1999, availableCopies: 3 },
            { bookId: 10, title: "Meditations", author: "Marcus Aurelius", category: "Philosophy", publishedYear: 180, availableCopies: 2 }
        ];

        await Book.insertMany(books);
        console.log(" 10 books created successfully");
        process.exit();
    } catch (err) {
        console.error(" Error creating books:", err.message);
        process.exit(1);
    }
}

createBooks();