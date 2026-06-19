import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const incomeRes = await axios.get(
        "http://localhost:5000/api/income"
      );

      const expenseRes = await axios.get(
        "http://localhost:5000/api/expense"
      );

      const incomeTotal = incomeRes.data.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      const expenseTotal = expenseRes.data.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      setTotalIncome(incomeTotal);
      setTotalExpense(expenseTotal);
    } catch (error) {
      console.log(error);
    }
  };

  const balance = totalIncome - totalExpense;

  return (
    
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-2">
  Financial Habit Tracker
</h1>

<p className="text-center text-gray-600 mb-8">
  Manage your income, expenses, goals and habits efficiently
</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Total Income
          </h2>
          <p className="text-2xl font-bold text-green-600">
            ₹{totalIncome}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Total Expense
          </h2>
          <p className="text-2xl font-bold text-red-600">
            ₹{totalExpense}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-semibold">
            Balance
          </h2>
          <p className="text-2xl font-bold text-blue-600">
            ₹{balance}
          </p>
        </div>
      </div>

      <div className="mt-8 flex gap-4">
        <button
          onClick={() => (window.location.href = "/income")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Income
        </button>

        <button
          onClick={() => (window.location.href = "/expenses")}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Expenses
        </button>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
          className="bg-gray-700 text-white px-4 py-2 rounded"
        >
          Logout
        </button>

        <button
        onClick={() => (window.location.href = "/analytics")}
        className="bg-purple-600 text-white px-4 py-2 rounded"
>
  Analytics
</button>

<button
  onClick={() => (window.location.href = "/goals")}
  className="bg-yellow-600 text-white px-4 py-2 rounded"
>
  Goals
</button>

<button
  onClick={() => (window.location.href = "/habits")}
  className="bg-indigo-600 text-white px-4 py-2 rounded"
>
  Habits
</button>

<button
  onClick={() => (window.location.href = "/admin")}
  className="bg-black text-white px-4 py-2 rounded"
>
  Admin
</button>

      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
  <div className="bg-green-100 p-5 rounded-xl shadow">
    <h2 className="font-bold text-lg">💰 Income Status</h2>
    <p className="text-green-700">
      Total Income: ₹{totalIncome}
    </p>
  </div>

  <div className="bg-red-100 p-5 rounded-xl shadow">
    <h2 className="font-bold text-lg">💸 Expense Status</h2>
    <p className="text-red-700">
      Total Expense: ₹{totalExpense}
    </p>
  </div>

  <div className="bg-blue-100 p-5 rounded-xl shadow">
    <h2 className="font-bold text-lg">📊 Financial Health</h2>
    <p className="text-blue-700">
      Current Balance: ₹{balance}
    </p>
  </div>
</div>
<div className="mt-10 text-center text-gray-500">
  <p>Financial Habit Tracker © 2026</p>
  <p>Developed by Shagun Gupta</p>
</div>
    </div>
    
  );
}

export default Dashboard;

