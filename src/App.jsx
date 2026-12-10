
import { useState, useEffect } from "react";

import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import Charts from "./components/Charts";
import TransactionList from "./components/TransactionList";

import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;
  });

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Add transaction
  function addTransaction(newTransaction) {
    setTransactions((prev) => [newTransaction, ...prev]);
  }

  // Delete transaction
  function deleteTransaction(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmDelete) {
      setTransactions((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  }

  // Filter transactions by month
  const monthlyTransactions = transactions.filter(
    (item) => item.date.slice(0, 7) === selectedMonth
  );

  // Search and category filter
  const filteredTransactions = monthlyTransactions.filter((item) => {
    const matchesSearch = item.description
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Export CSV
  function exportCSV() {
    if (transactions.length === 0) {
      alert("No transactions available to export.");
      return;
    }

    const headers = [
      "Description",
      "Amount",
      "Type",
      "Category",
      "Date",
    ];

    const rows = transactions.map((item) =>
      [
        item.description,
        item.amount,
        item.type,
        item.category,
        item.date,
      ]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(",")
    );

    const csv = [
      headers.join(","),
      ...rows,
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "expense-tracker.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your money. Track your future.</p>
        </div>

        <button className="export-button" onClick={exportCSV}>
          ↓ Export CSV
        </button>
      </header>

      <main>
        <div className="month-filter">
          <label>Select Month: </label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </div>

        <Summary transactions={monthlyTransactions} />

        <div className="main-grid">
          <ExpenseForm onAdd={addTransaction} />

          <div className="analysis-section">
            <h2>Financial Analysis</h2>
            <Charts transactions={monthlyTransactions} />
          </div>
        </div>

        <section className="transactions-section">
          <div className="transaction-header">
            <h2>Transaction History</h2>

            <div className="filters">
              <input
                type="text"
                placeholder="Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Education">Education</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Health">Health</option>
                <option value="Bills">Bills</option>
                <option value="Salary">Salary</option>
                <option value="Business">Business</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <TransactionList
            transactions={filteredTransactions}
            onDelete={deleteTransaction}
          />
        </section>
      </main>

      <footer>
        <p>Expense Tracker | React JS Assignment 8</p>
      </footer>
    </div>
  );
}

export default App;
