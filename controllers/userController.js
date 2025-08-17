const User = require("../models/User");
const router = require("../routes/bookRoutes");
const middleware = require("../middleware/authMiddleware");
const createToken = require("../utils/token");

// Register new user
const registerUser = async(req, res)=>{
    const { _id, name, email, password } = req.body;
    try {
        const user = await User.register(name, email, password);

        // Create token
        const token = createToken(_id);
        res.status(200).json({ name, email, password, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Login user
const loginUser = async(req, res)=>{
    const { _id, email, password } = req.body;
    try {
        const user = await User.login(email, password);

        // Create token
        const token = createToken(_id);
        res.status(200).json({ email, password, token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};




module.exports = {
    loginUser,
    registerUser,
}