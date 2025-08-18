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

const {
  validateBookCreate,
  validateBookUpdate,
} = require("../middleware/validators");

router.use(authMiddleware);

// Get all books
router.get("/", getAllBooks);

// Get Single book
router.get("/:id", getBookById);

// Create book
router.post("/", validateBookCreate, createBook);

// Update book
router.patch("/:id", validateBookUpdate, editBookById);

// Delete book
router.delete("/:id", deleteBookById);

module.exports = router;
