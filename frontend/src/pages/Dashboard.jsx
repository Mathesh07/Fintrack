import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell,
} from "recharts";
import { Wallet, TrendingDown, TrendingUp } from "lucide-react";

const INCOME_COLOR = "#4ade";  
const EXPENSE_COLOR = "#f87171"; 

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:8000/api/transactions", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(res.data);
      } catch (err) {
        console.error("Failed to fetch transactions", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, [token]);

  const summaryData = useMemo(() => {
    return transactions.reduce(
      (acc, transaction) => {
        if (transaction.type === "income") {
          acc.totalIncome += transaction.amount;
        } else {
          acc.totalExpenses += transaction.amount;
        }
        return acc;
      },
      { totalIncome: 0, totalExpenses: 0 }
    );
  }, [transactions]);

  const { totalIncome, totalExpenses } = summaryData;
  const balance = totalIncome - totalExpenses;

  const pieChartData = [
    { name: "Income", value: totalIncome },
    { name: "Expenses", value: totalExpenses },
  ];

  const PIE_COLORS = [INCOME_COLOR, EXPENSE_COLOR];

  const barChartData = useMemo(() => {
    const monthlyData = {};
    transactions.forEach((transaction) => {
      const month = new Date(transaction.date).toLocaleString('en-US', { month: 'short', year: '2-digit' });
      if (!monthlyData[month]) {
        monthlyData[month] = { month, income: 0, expenses: 0 };
      }
      if (transaction.type === "income") {
        monthlyData[month].income += transaction.amount;
      } else {
        monthlyData[month].expenses += transaction.amount;
      }
    });
    const sortedData = Object.values(monthlyData);
    sortedData.sort((a, b) => new Date(a.month) - new Date(b.month));
    return sortedData;
  }, [transactions]);

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [transactions]);


  if (loading) {
    return <div className="p-8 pt-24 text-center text-lg">Loading Dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 pt-24 pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-blue-800 mb-8">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        <SummaryCard icon={Wallet} title="Total Balance" value={balance} color="text-gray-700" />
        <SummaryCard icon={TrendingUp} title="Total Income" value={totalIncome} color="text-blue-500" />
        <SummaryCard icon={TrendingDown} title="Total Expenses" value={totalExpenses} color="text-rose-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
        {/* Bar Chart */}
        <div className="lg:col-span-3 bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Transaction Activity</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" stroke="#666" fontSize={12} tickLine={false} />
              <YAxis stroke="#666" fontSize={12} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '0.5rem', border: '1px solid #ddd' }} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="income" fill={INCOME_COLOR} name="Income" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill={EXPENSE_COLOR} name="Expenses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Summary</h2>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie data={pieChartData} cx="50%" cy="50%" outerRadius={120} dataKey="value" label>
                {pieChartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Transactions</h2>
        <ul className="divide-y divide-gray-200">
          {recentTransactions.map((tx) => (
            <li key={tx._id} className="py-4 flex justify-between items-center">
              <p className="text-gray-800 capitalize">{tx.category}</p>
              <span className={`font-semibold ${tx.type === "income" ? "text-blue-500" : "text-rose-500"}`}>
                {tx.type === "income" ? "+ " : "- "}₹{tx.amount.toLocaleString('en-IN')}
              </span>
            </li>
          ))}
          {transactions.length === 0 && <p className="text-center text-gray-500 py-4">No recent transactions found.</p>}
        </ul>
      </div>
    </div>
  );
};

const SummaryCard = ({ icon: Icon, title, value, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
     <Icon className={color} size={28} />
    <div>
      <h2 className="text-md font-medium text-gray-500">{title}</h2>
      <p className="text-3xl font-bold text-gray-800 mt-1">₹{value.toLocaleString('en-IN')}</p>
    </div>
  </div>
);

export default Dashboard; 