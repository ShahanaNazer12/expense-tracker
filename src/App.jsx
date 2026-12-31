
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { addExpense, deleteExpense } from "./redux/expenseSlice";

import "./App.css";

const categories = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Others",
];

function App() {
  // Get expenses from Redux store
  const expenses = useSelector(
    (state) => state.expenses.expenses
  );

  // Get dispatch function
  const dispatch = useDispatch();

  // Form states
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  // Calculate total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  // Add expense
  const handleAddExpense = (e) => {
    e.preventDefault();

    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid name and amount.");
      return;
    }

    const newExpense = {
      id: crypto.randomUUID(),
      name: name.trim(),
      amount: Number(amount),
      category: category,
      date: new Date().toLocaleDateString("en-IN"),
    };

    // Send expense to Redux store
    dispatch(addExpense(newExpense));

    // Clear form
    setName("");
    setAmount("");
    setCategory("Food");
  };

  // Delete expense
  const handleDeleteExpense = (id) => {
    dispatch(deleteExpense(id));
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

          {expenses.length === 0 ? (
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
                  key={expense.id}
                >

                  <div className="expense-icon">
                    {expense.category === "Food" && "🍔"}
                    {expense.category === "Travel" && "🚌"}
                    {expense.category === "Shopping" && "🛍️"}
                    {expense.category === "Bills" && "💡"}
                    {expense.category === "Others" && "📦"}
                  </div>

                  <div className="expense-details">
                    <h3>{expense.name}</h3>

                    <p>
                      {expense.category} · {expense.date}
                    </p>
                  </div>

                  <div className="expense-right">

                    <strong>
                      ₹
                      {expense.amount.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                      })}
                    </strong>

                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() =>
                        handleDeleteExpense(expense.id)
                      }
                      aria-label={`Delete ${expense.name}`}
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
