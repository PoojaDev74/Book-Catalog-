const Book = require("../models/Book");

// Get all books 
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            message: "Books fetched successfully",
            data: books,
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get single book
const getBookById = async (req, res) => {
    try {
        const id = req.params.id;
        const bookData = await Book.findById({ _id: id });
        if (!bookData) {
            return res.status(404).json({
               success: false,
               message: "Book not found",
            });
        }
        res.status(200).json({
          success: true,
          message: "Book fetched successfully",
          data: bookData,
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Create a new book
const createBook = async (req, res) => {
    const { title, author, genre, price, inStock } = req.body;
    try {
        const newBook = new Book(req.body);
        const book = await newBook.save();
        res.status(201).json({
          success: true,
          message: "Book created successfully",
          data: book,
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Update book by Id
const editBookById = async (req, res) => {
    try {
        const id = req.params.id;
        const updatedBook = await Book.findByIdAndUpdate({ _id: id }, req.body, { new: true });
        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }
        res.status(200).json({
           success: true,
           message: "Book updated successfully",
           data: updatedBook,
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
}

// Delete book by id
const deleteBookById = async (req, res) => {
    try {
        const id = req.params.id;
        const deletedBook = await Book.findByIdAndDelete({ _id: id });
        if (!deletedBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found",
            });
        }
        res.status(200).json({
          success: true,
          message: "Book deleted successfully",
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    editBookById,
    deleteBookById
};
