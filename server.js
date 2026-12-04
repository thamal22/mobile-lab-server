require("dotenv").config();


const express = require("express");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");
const auth = require("./middleware/auth");

const app = express();
const port = 3000;

// Import notes routes
const notesRoutes = require("./routes/notes");

// Logger middleware
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

// Error handler
const errorHandler = (err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({
        message: "Internal server error"
    });
};

app.use(logger);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/notes", auth, notesRoutes);

app.use(errorHandler);

// Connect to MongoDB
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB");

        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.log("Could not connect to MongoDB:", err.message);
    });