const { body, param, validationResult } = require("express-validator");


const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: errors.array(),
    });
  }
  next();
};

// User validation
const validateRegister = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  handleValidation,
];

const validateLogin = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password is required"),
  handleValidation,
];

// Book validation
const validateBookCreate = [
  body("title").notEmpty().withMessage("Title is required"),
  body("author").notEmpty().withMessage("Author is required"),
  body("genre").notEmpty().withMessage("Genre is required"),
  body("price").isNumeric().withMessage("Price must be a number"),
  handleValidation,
];

const validateBookUpdate = [
  param("id").isMongoId().withMessage("Invalid book ID"),
  body("price")
    .optional()
    .isNumeric()
    .withMessage("Price must be a number"),
  body("inStock")
    .optional()
    .isBoolean()
    .withMessage("inStock must be true or false"),
  handleValidation,
];

module.exports = {
  validateRegister,
  validateLogin,
  validateBookCreate,
  validateBookUpdate,
};
