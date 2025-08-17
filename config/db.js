const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await 
        mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});
    console.log("connection established");
} catch (err) {
    console.log(`Error is : ${err}`);
}

};


module.exports = connectDB;
