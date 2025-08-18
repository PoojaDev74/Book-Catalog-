const mongoose = require("mongoose");
<<<<<<< HEAD
const bcrypt = require("bcrypt");
=======
const bcrypt = require("bcrypt"); 

>>>>>>> ba4b107d7c868178ffe82da7a3ed07c8a78772bf
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
}, { timestamps: true });

//Static register function
userSchema.statics.register = async (name, email, password) => {
  const exists = await User.findOne({ email });
  if (exists) {
    throw Error("Email already exits!");
  }

  const salt = await bcrypt.genSalt(10); //provides 10string to password
  const hash = await bcrypt.hash(password, salt); //hashing the password and merging it with salt

  const user = await User.create({ name, email, password: hash });
  return user;
};

//Static Login Function
userSchema.statics.login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw Error("incorrect Email!");
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw Error("incorrect password!");
  }
  return user;
};

const User = new mongoose.model("User", userSchema);

module.exports = User;
