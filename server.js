const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();

// Port
const port = process.env.PORT || 5000;

// DB connection
connectDB();

// Require Routes
const  bookRoutes = require("./routes/bookRoutes");
const userRoutes = require("./routes/userRoutes");

// Middleware
app.use(express.json());

const allowedOrigins = [
  "https://book-catalog-vnix.onrender.com",
  "http://localhost:5000"
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  allowedHeaders: "Content-Type,Authorization",
};

app.use(cors());

app.get("/", (req, res)=>{
    res.send("hello!");
});

// Routes
app.use("/api/books", bookRoutes);
app.use("/api/user", userRoutes);


app.listen(port, ()=>{
    console.log(`Server is running on PORT: ${port}`);
});
