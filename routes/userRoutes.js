const express = require("express");
const router = express.Router();

const { loginUser, registerUser } = require("../controllers/userController");
const { validateRegister, validateLogin } = require("../middleware/validators");

// login user
router.post("/login", validateLogin, loginUser);


// register new user
router.post("/register", validateRegister, registerUser);

module.exports = router;
