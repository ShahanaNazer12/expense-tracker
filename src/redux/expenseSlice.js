
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  expenses: [],
  loading: false,
  error: null,
};

const expenseSlice = createSlice({
  name: "expenses",

  initialState,

  reducers: {
    // Store expenses fetched from MongoDB
    setExpenses: (state, action) => {
      state.expenses = action.payload;
    },

    // Add a new expense to Redux
    addExpense: (state, action) => {
      state.expenses.unshift(action.payload);
    },

    // Delete an expense from Redux
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter(
        (expense) => expense._id !== action.payload
      );
    },

    // Handle loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Handle errors
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setExpenses,
  addExpense,
  deleteExpense,
  setLoading,
  setError,
} = expenseSlice.actions;

export default expenseSlice.reducer;
