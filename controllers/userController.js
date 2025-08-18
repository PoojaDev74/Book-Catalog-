const User = require("../models/User");
const router = require("../routes/bookRoutes");
const middleware = require("../middleware/authMiddleware");
const createToken = require("../utils/token");

// Register new user
const registerUser = async(req, res)=>{
    const { name, email, password } = req.body;
    try {
        const user = await User.register(name, email, password);

        // Create token
        const token = createToken(user._id);
         res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                name: user.name,
                email: user.email,
                token,
            },
        });
    } catch (error) {
      res.status(409).json({ // conflict if email already exists
        success: false,
        message: error.message,
      });
    }
};

// Login user
const loginUser = async(req, res)=>{
    const { email, password } = req.body;
    try {
        const user = await User.login(email, password);

        // Create token
        const token = createToken(user._id);
           res.status(200).json({
              success: true,
              message: "Login successful",
              data: {
                name: user.name,
                email: user.email,
                token,
               },
            });
    } catch (error) {
      res.status(401).json({ 
        success: false,
        message: error.message,
      });
    }
};


module.exports = {
    loginUser,
    registerUser,
}
