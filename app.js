require("./database/db");
const Book = require("./models/bookModel");

async function updateCopies() {
    try {
        const bookId = 1;
        const decreaseBy = 5;

        const book = await Book.findOne({ bookId });

        if (!book) {
            throw new Error("Book not found");
        }

        // Error occurs ONLY here
        if (book.availableCopies - decreaseBy < 0) {
            throw new Error("Negative stock not allowed");
        }

        // Normal update
        book.availableCopies -= decreaseBy;
        await book.save();

        console.log("✅ Update successful");
        console.log(book);

    } catch (error) {
        console.error("Handled Error:", error.message);
    } finally {
        process.exit();
    }
}

updateCopies();