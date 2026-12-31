
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

// Connect Database
connectDB();

// Routes
app.use("/api/expenses", require("./routes/expenseRoutes"));

// Test API
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend is Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
