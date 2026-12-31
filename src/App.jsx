
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";

import {
  setExpenses,
  addExpense,
  deleteExpense,
  setLoading,
  setError,
} from "./redux/expenseSlice";

import "./App.css";

const API_URL = "http://localhost:5000/api/expenses";

const categories = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Others",
];

function App() {
  const dispatch = useDispatch();

  // Get expenses from Redux store
  const expenses = useSelector(
    (state) => state.expenses.expenses
  );

  const loading = useSelector(
    (state) => state.expenses.loading
  );

  const error = useSelector(
    (state) => state.expenses.error
  );

  // Form states
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  // Fetch expenses when page loads
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const response = await axios.get(API_URL);

        dispatch(setExpenses(response.data));

      } catch (error) {
        console.error("Fetch Error:", error);
        dispatch(setError("Failed to load expenses."));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchExpenses();
  }, [dispatch]);

  // Calculate total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  // Add expense
  const handleAddExpense = async (e) => {
    e.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid name and amount.");
      return;
    }

    const newExpense = {
      title: name.trim(),
      amount: Number(amount),
      category,
      date: new Date().toISOString(),
    };

    try {
      dispatch(setError(null));

      // Send expense to backend
      const response = await axios.post(API_URL, newExpense);

      // Check the POST response
      console.log("POST Response:", response.data);

      // Update Redux with saved MongoDB document
    dispatch(addExpense(response.data.expense));

      // Clear form
      setName("");
      setAmount("");
      setCategory("Food");

    } catch (error) {
      console.error("Add Expense Error:", error);
      alert("Failed to add expense. Please try again.");
    }
  };

  // Delete expense
  const handleDeleteExpense = async (id) => {
    try {
      dispatch(setError(null));

      // Delete from MongoDB
      await axios.delete(`${API_URL}/${id}`);

      // Delete from Redux after successful API response
      dispatch(deleteExpense(id));

    } catch (error) {
      console.error("Delete Expense Error:", error);
      alert("Failed to delete expense.");
    }
  };

  return (
    <div className="app-container">

      {/* Header */}
      <header className="header">
        <div className="logo">Expense Tracker</div>
        <p>Manage your money smarter</p>
      </header>

      <main className="dashboard">

        {/* Total Expenses */}
        <section className="summary-card">
          <p>Total Expenses</p>

          <h1>
            ₹
            {totalExpenses.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </h1>

          <span>Your total recorded spending</span>
        </section>

        {/* Add Expense Form */}
        <section className="form-card">
          <h2>Add New Expense</h2>

          <form onSubmit={handleAddExpense}>

            <div className="form-group">
              <label>Expense Name</label>

              <input
                type="text"
                placeholder="e.g. Grocery shopping"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Amount (₹)</label>

              <input
                type="number"
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="add-btn">
              + Add Expense
            </button>

          </form>
        </section>

        {/* Expense History */}
        <section className="history-card">

          <div className="history-header">
            <h2>Expense History</h2>
            <span>{expenses.length} transactions</span>
          </div>

          {loading ? (
            <div className="empty-state">
              <p>Loading expenses...</p>
            </div>
          ) : error ? (
            <div className="empty-state">
              <p>{error}</p>
            </div>
          ) : expenses.length === 0 ? (
            <div className="empty-state">
              <p>🧾</p>
              <h3>No expenses yet</h3>
              <span>Add your first expense to get started.</span>
            </div>
          ) : (
            <div className="expense-list">

              {expenses.map((expense) => (
                <div
                  className="expense-item"
                  key={expense._id}
                >

                  <div className="expense-icon">
                    {expense.category === "Food" && "🍔"}
                    {expense.category === "Travel" && "🚌"}
                    {expense.category === "Shopping" && "🛍️"}
                    {expense.category === "Bills" && "💡"}
                    {expense.category === "Others" && "📦"}
                  </div>

                  <div className="expense-details">
                    <h3>{expense.title}</h3>

                    <p>
                      {expense.category} ·{" "}
                      {new Date(expense.date).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <div className="expense-right">

                    <strong>
                      ₹
                      {Number(expense.amount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </strong>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDeleteExpense(expense._id)}
                      aria-label={`Delete ${expense.title}`}
                    >
                      Delete
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

      {/* Footer */}
      <footer>
        <p>ExpenseFlow © 2026 | Track your spending</p>
      </footer>

    </div>
  );
}

export default App;
