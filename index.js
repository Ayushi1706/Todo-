const express = require("express");
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());

// DB connection
const dbConnect = require("./config/database");
dbConnect();

// routes
const todoRoutes = require("./routes/todos");
app.use("/api/v1", todoRoutes);

// default route
app.get("/", (req, res) => {
    res.send("<h1>This is HOMEPAGE</h1>");
});

// start server (LAST)
app.listen(PORT, () => {
    console.log(`app started on port ${PORT}`);
});
