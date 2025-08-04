import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, ArrowDownUp, Tag, IndianRupee, Calendar, Trash2, TrendingUp, TrendingDown } from "lucide-react";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    type: "income",
    category: "",
    amount: "",
    date: new Date().toISOString().split('T')[0],
  });

  const token = localStorage.getItem("token");

  // --- Data Fetching and Management ---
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
        const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
        setTransactions(sorted);
      } catch (err) {
        console.error("Failed to fetch transactions", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [token]);

  // --- Form Handlers ---
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!form.category || !form.amount || !form.date) {
      alert("Please fill out all fields.");
      return;
    }
    try {
      const res = await axios.post(
        "http://localhost:8000/api/transactions",
        { ...form, amount: parseFloat(form.amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTransactions([res.data, ...transactions]);
      setForm({ type: "income", category: "", amount: "", date: new Date().toISOString().split('T')[0] });
    } catch (err) {
      console.error("Failed to add transaction", err);
    }
  };

  // --- Delete Handler ---
  const handleDeleteTransaction = async (id) => {
    if (!id) return;
    const isConfirmed = window.confirm("Are you sure you want to delete this transaction?");
    if (isConfirmed) {
      try {
        await axios.delete(`http://localhost:8000/api/transactions/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(transactions.filter((txn) => txn._id !== id));
      } catch (err) {
        console.error("Failed to delete transaction", err);
      }
    }
  };

  // --- Helper to format date ---
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    // FIX: Added pt-24 to push content down below the fixed navbar
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-8 pt-24 pb-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Transactions</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          {/* --- Column 1: Add Transaction Form --- */}
          <div className="lg:col-span-1 mb-8 lg:mb-0">
            <div className="bg-white p-6 rounded-2xl shadow-md">
              <h2 className="text-2xl font-semibold text-gray-700 mb-5 flex items-center">
                <Plus size={24} className="mr-2" /> Add Transaction
              </h2>
              <form onSubmit={handleAddTransaction} className="space-y-4">
                {/* Type Selector */}
                <div>
                  <label className="text-sm font-medium text-gray-600 mb-1 block">Type</label>
                  <div className="relative">
                    <ArrowDownUp size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    {/* THEME UPDATE: Changed focus colors to blue */}
                    <select name="type" value={form.type} onChange={handleChange} className="w-full pl-9 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-800">
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </div>
                </div>
                {/* Category Input */}
                <div>
                   <label className="text-sm font-medium text-gray-600 mb-1 block">Category</label>
                   <div className="relative">
                     <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                     {/* THEME UPDATE: Changed focus colors to blue */}
                     <input name="category" type="text" placeholder="e.g., Salary, Groceries" value={form.category} onChange={handleChange} className="w-full pl-9 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-800" required />
                   </div>
                </div>
                {/* Amount Input */}
                <div>
                   <label className="text-sm font-medium text-gray-600 mb-1 block">Amount</label>
                   <div className="relative">
                     <IndianRupee size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                     {/* THEME UPDATE: Changed focus colors to blue */}
                     <input name="amount" type="number" placeholder="0.00" value={form.amount} onChange={handleChange} className="w-full pl-9 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-800" required />
                   </div>
                </div>
                {/* Date Input */}
                <div>
                   <label className="text-sm font-medium text-gray-600 mb-1 block">Date</label>
                   <div className="relative">
                     <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                     {/* THEME UPDATE: Changed focus colors to blue */}
                     <input name="date" type="date" value={form.date} onChange={handleChange} className="w-full pl-9 p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-800" required />
                   </div>
                </div>
                {/* Submit Button */}
                {/* THEME UPDATE: Changed button gradient to blue */}
                <button type="submit" className="w-full mt-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-transform transform hover:scale-102">
                  <Plus size={20} className="mr-2" /> Add Transaction
                </button>
              </form>
            </div>
          </div>

          {/* --- Column 2: Transactions List --- */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-2xl shadow-md h-full">
              <h2 className="text-2xl font-semibold text-gray-700 mb-5">Recent Transactions</h2>
              {loading ? (
                <p className="text-center text-gray-500 py-8">Loading...</p>
              ) : transactions.length > 0 ? (
                // Added a max height and scroll for long lists
                <ul className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {transactions.map((txn) => (
                    <li key={txn._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                      <div className="flex items-center">
                         {/* THEME UPDATE: Changed icon colors to blue/rose */}
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 ${txn.type === 'income' ? 'bg-blue-100 text-blue-600' : 'bg-rose-100 text-rose-500'}`}>
                          {txn.type === 'income' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 capitalize">{txn.category}</p>
                          <p className="text-sm text-gray-500">{formatDate(txn.date)}</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                         {/* THEME UPDATE: Changed amount colors to blue/rose */}
                        <p className={`font-semibold text-lg mr-4 ${txn.type === 'income' ? 'text-blue-600' : 'text-rose-500'}`}>
                          {txn.type === 'income' ? '+' : '-'} ₹{txn.amount.toLocaleString('en-IN')}
                        </p>
                        <button onClick={() => handleDeleteTransaction(txn._id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-100 rounded-full transition">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-10">
                  <p className="font-semibold text-gray-600">No transactions yet!</p>
                  <p className="text-sm text-gray-400">Add one using the form to get started.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;