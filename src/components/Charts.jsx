
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = [
  "#818cf8",
  "#34d399",
  "#fbbf24",
  "#f87171",
  "#38bdf8",
  "#c084fc",
  "#fb923c",
  "#a3e635",
];

function Charts({ transactions }) {
  const expenses = transactions.filter(
    (item) => item.type === "expense"
  );

  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || {
        name: item.category,
        value: 0,
      };

      acc[item.category].value += Number(item.amount);
      return acc;
    }, {})
  );

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount), 0
  );

  const barData = [
    { name: "Income", amount: income },
    { name: "Expenses", amount: totalExpense },
  ];

  const dailyData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.date] = acc[item.date] || {
        date: item.date,
        amount: 0,
      };

      acc[item.date].amount += Number(item.amount);
      return acc;
    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3>Expenses by Category</h3>

        {categoryData.length === 0 ? (
          <p className="empty">No expense data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="chart-card">
        <h3>Income vs Expenses</h3>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#cbd5e1" />
            <YAxis stroke="#cbd5e1" />
            <Tooltip />
            <Bar dataKey="amount" fill="#818cf8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card full-chart">
        <h3>Daily Expenses Trend</h3>

        {dailyData.length === 0 ? (
          <p className="empty">No daily expense data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="date" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#34d399"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default Charts;
