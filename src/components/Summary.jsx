
function Summary({ transactions }) {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expenses;

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <p>Total Income</p>
        <h2 className="green">
          ₹{income.toLocaleString("en-IN")}
        </h2>
      </div>

      <div className="summary-card">
        <p>Total Expenses</p>
        <h2 className="red">
          ₹{expenses.toLocaleString("en-IN")}
        </h2>
      </div>

      <div className="summary-card">
        <p>Available Balance</p>
        <h2 className="blue">
          ₹{balance.toLocaleString("en-IN")}
        </h2>
      </div>
    </div>
  );
}

export default Summary;
