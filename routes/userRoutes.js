const express = require("express");
const router = express.Router();

const { loginUser, registerUser } = require("../controllers/userController");

// login user
router.post("/login", loginUser);




// register new user
router.post("/register", registerUser);

module.exports = router;