const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const Book = require("../models/Book");

const router = express.Router();

// require Controllers
const { 
    getAllBooks, 
    getBookById, 
    createBook, 
    editBookById, 
    deleteBookById 
} = require("../controllers/bookController");

router.use(authMiddleware);

// Get all books
router.get("/", getAllBooks);

// Get Single book
router.get("/:id", getBookById);

// Create book
router.post("/", createBook)

// Update book
router.patch("/:id", editBookById )

// Delete book
router.delete("/:id", deleteBookById);

module.exports = router;
