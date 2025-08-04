import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const Income = () => {
  const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchIncome = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/transactions", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        // Filter the transactions to only include 'income' types
        const allTransactions = res.data;
        const filteredIncome = allTransactions.filter(
          (transaction) => transaction.type === "income"
        );

        setIncomeData(filteredIncome);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch income data:", error);
        setLoading(false); // Also set loading to false on error
      }
    };

    fetchIncome();
  }, [token]); // Added token as a dependency

  const formatChartData = () => {
    const grouped = {};

    // This function now automatically works with only income data
    incomeData.forEach((item) => {
      // Using a more robust date formatting for better sorting
      const date = new Date(item.date).toLocaleDateString('en-CA'); // YYYY-MM-DD format
      if (!grouped[date]) {
        grouped[date] = 0;
      }
      grouped[date] += item.amount;
    });

    return Object.entries(grouped)
      .map(([date, amount]) => ({
        // Re-format date for display
        date: new Date(date).toLocaleDateString(),
        amount,
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date)); // Sort data by date for the chart
  };

  return (
    <div className="min-h-screen px-6 pt-24 pb-10 bg-[#ffffff] text-black">
      <h1 className="text-4xl font-bold mb-2 text-green-400">Income Overview</h1>
      <p className="mb-8 text-lg text-black-300">
        Track your earnings over time and analyze your income trends.
      </p>

      {loading ? (
        <p className="text-center text-xl">Loading...</p>
      ) : incomeData.length === 0 ? (
        <div className="text-center p-10 bg-gray-100 rounded-lg">
           <p className="text-xl font-semibold text-gray-700">No Income Records Found 🤔</p>
           <p className="text-md text-gray-500 mt-2">Looks like you haven't added any income yet. Add a transaction to get started!</p>
        </div>
      ) : (
        <>
          <div className="w-full h-80 mb-10 bg-[#f9f9f9] rounded-xl shadow-lg p-4">
            <h2 className="text-2xl font-semibold mb-4 text-[#10b981]">Income Trends</h2>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={formatChartData()} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="date" stroke="#666" fontSize={12} />
                <YAxis stroke="#666" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #ccc' }}
                  labelStyle={{ color: '#000000' }}
                  formatter={(value) => [`₹${value.toLocaleString()}`, "Amount"]}
                />
                <Bar dataKey="amount" fill="#34D399" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-[#f9f9f9] rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-[#10b981]">Income Transactions</h2>
            <ul className="divide-y divide-gray-200">
              {incomeData.map((item) => (
                <li key={item._id} className="py-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-800">{item.category}</p>
                    <p className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()}</p>
                  </div>
                  <span className="text-lg font-semibold text-green-500">+ ₹{item.amount.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default Income;