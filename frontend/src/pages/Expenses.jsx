import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const Expenses = () => {
  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchExpenses = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get("http://localhost:8000/api/transactions", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Filter transactions to only include 'expense' types
        const allTransactions = res.data;
        const filteredExpenses = allTransactions.filter(
          (transaction) => transaction.type === "expense"
        );

        setExpenseData(filteredExpenses);
      } catch (error) {
        console.error("Failed to fetch expense data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchExpenses();
  }, [token]);

  const formatChartData = () => {
    const grouped = {};

    expenseData.forEach((item) => {
      // Use YYYY-MM-DD format for reliable grouping and sorting
      const date = new Date(item.date).toLocaleDateString('en-CA');
      if (!grouped[date]) {
        grouped[date] = 0;
      }
      grouped[date] += item.amount;
    });

    return Object.entries(grouped)
      .map(([date, amount]) => ({
        // Re-format date for display purposes
        date: new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
        amount,
      }))
      // Sort data by the original date to ensure the chart is chronological
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  };

  return (
    <div className="min-h-screen px-6 pt-24 pb-10 bg-[#ffffff] text-black">
      <h1 className="text-4xl font-bold mb-2 text-red-500">Expenses Overview</h1>
      <p className="mb-8 text-lg text-gray-600">
        Monitor your spending and identify your expense patterns.
      </p>

      {loading ? (
        <p className="text-center text-xl">Loading your expense data...</p>
      ) : expenseData.length === 0 ? (
        <div className="text-center p-10 bg-gray-100 rounded-lg shadow-sm">
           <p className="text-xl font-semibold text-gray-700">No Expenses Found 🎉</p>
           <p className="text-md text-gray-500 mt-2">Great job keeping your spending in check!</p>
        </div>
      ) : (
        <>
          {/* Chart Section */}
          <div className="w-full h-96 mb-10 bg-[#f9f9f9] rounded-xl shadow-lg p-4">
            <h2 className="text-2xl font-semibold mb-4 text-[#dc2626]">Expense Trends</h2>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={formatChartData()} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                {/* Defining a gradient for the bar fill */}
                <defs>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f87171" stopOpacity={0.9}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
                <XAxis dataKey="date" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(239, 68, 68, 0.1)' }}
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #ddd', borderRadius: '0.5rem' }}
                  labelStyle={{ color: '#000000', fontWeight: 'bold' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, "Amount"]}
                />
                <Bar dataKey="amount" fill="url(#expenseGradient)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Expense List Section */}
          <div className="bg-[#f9f9f9] rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#dc2626]">Recent Expenses</h2>
            <ul className="divide-y divide-gray-200">
              {expenseData.slice(0, 10).map((item) => ( // Showing latest 10 for brevity
                <li key={item._id} className="py-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-800">{item.category}</p>
                    <p className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()}</p>
                  </div>
                  <span className="text-lg font-semibold text-red-500">- ₹{item.amount.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default Expenses;