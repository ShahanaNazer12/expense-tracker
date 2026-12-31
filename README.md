# Expense Tracker – React & Redux Toolkit

A simple and user-friendly Expense Tracker application built using React and Redux Toolkit to manage and track daily expenses.

## 🚀 Project Overview

The Expense Tracker helps users record, organize, and monitor their daily expenses. It uses Redux Toolkit for centralized state management, making expense data easier to manage across components.

## ✨ Features

- Add new expenses.
- View all recorded expenses.
- Categorize expenses.
- Delete existing expenses.
- Calculate total expenses.
- Manage application state using Redux Toolkit.
- Simple and responsive user interface.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- Redux Toolkit
- React Redux
- HTML5
- CSS3
- Vite

## 📂 Project Structure

```text
src/
├── app/
│   └── store.js
│
├── features/
│   └── expenses/
│       └── expenseSlice.js
│
├── components/
│
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/ShahanaNazer12/expense-tracker.git
```

**2. Navigate to the project directory**

```bash
cd expense-tracker
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## 🔄 State Management

This application uses Redux Toolkit for centralized state management.

- **Store:** Holds the application state.
- **Slice:** Manages expense-related state and reducers.
- **useSelector:** Accesses data from the Redux store.
- **useDispatch:** Dispatches actions to update the state.
- **Provider:** Makes the Redux store available throughout the React application.

## 🔮 Future Improvements

- Integrate MongoDB for permanent data storage.
- Develop backend APIs using Node.js and Express.js.
- Add expense editing functionality.
- Implement expense filtering and search.
- Add monthly and category-wise expense summaries.

## 👩‍💻 Author

**Shahana Sherin**
