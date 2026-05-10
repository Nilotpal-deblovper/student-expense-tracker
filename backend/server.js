require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Check if MONGO_URI is set
if (!process.env.MONGO_URI) {
  console.error("ERROR: MONGO_URI is not set in .env file. Please check your configuration.");
  // Don't exit immediately to allow the server to start (to avoid constant crashes on Render if misconfigured), 
  // but note that DB operations will fail.
}

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Mongoose Schema & Model for Expense
const expenseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  }
}, { timestamps: true });

const Expense = mongoose.model("Expense", expenseSchema);

// REST API Routes

// GET: Fetch all expenses, sorted by date descending (newest first)
app.get("/expenses", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Error fetching expenses", error: error.message });
  }
});

// POST: Add a new expense
app.post("/expenses", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    
    // Basic validation
    if (!title || !amount || !category || !date) {
      return res.status(400).json({ message: "Please provide all required fields." });
    }

    const newExpense = new Expense({
      title,
      amount,
      category,
      date
    });

    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({ message: "Error saving expense", error: error.message });
  }
});

// DELETE: Remove an expense by ID
app.delete("/expenses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedExpense = await Expense.findByIdAndDelete(id);
    
    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    
    res.json({ message: "Expense deleted successfully", deletedExpense });
  } catch (error) {
    res.status(500).json({ message: "Error deleting expense", error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
