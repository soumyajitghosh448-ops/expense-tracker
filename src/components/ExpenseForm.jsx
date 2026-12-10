
import { useState } from "react";

function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({
    description: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().slice(0, 10),
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.description.trim() || Number(form.amount) <= 0) {
      alert("Please enter valid details.");
      return;
    }

    onAdd({
      ...form,
      amount: Number(form.amount),
      id: Date.now(),
    });

    setForm({
      description: "",
      amount: "",
      type: "expense",
      category: "Food",
      date: new Date().toISOString().slice(0, 10),
    });
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h3>Add New Transaction</h3>

      <label>Transaction Type</label>
      <select name="type" value={form.type} onChange={handleChange}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <label>Description</label>
      <input
        name="description"
        placeholder="Example: Grocery Shopping"
        value={form.description}
        onChange={handleChange}
        required
      />

      <label>Amount (₹)</label>
      <input
        name="amount"
        type="number"
        min="0.01"
        step="0.01"
        placeholder="Enter amount"
        value={form.amount}
        onChange={handleChange}
        required
      />

      <label>Category</label>
      <select
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Education</option>
        <option>Entertainment</option>
        <option>Health</option>
        <option>Bills</option>
        <option>Salary</option>
        <option>Business</option>
        <option>Other</option>
      </select>

      <label>Date</label>
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        required
      />

      <button type="submit" className="add-button">
        + Add Transaction
      </button>
    </form>
  );
}

export default ExpenseForm;
