
function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transaction-card">
      <h3>Recent Transactions</h3>

      {transactions.length === 0 ? (
        <p className="empty">No transactions found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.description}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>
                    <span className={item.type}>
                      {item.type}
                    </span>
                  </td>
                  <td className={item.type}>
                    {item.type === "income" ? "+" : "-"}
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => onDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionList;
