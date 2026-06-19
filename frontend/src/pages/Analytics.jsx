import { useEffect, useState } from "react";
import axios from "axios";

function Analytics() {
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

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

      const totalIncome = incomeRes.data.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      const totalExpense = expenseRes.data.reduce(
        (sum, item) => sum + Number(item.amount),
        0
      );

      setIncome(totalIncome);
      setExpense(totalExpense);
    } catch (error) {
      console.log(error);
    }
  };

  const balance = income - expense;

  const savingsRate =
    income > 0
      ? ((balance / income) * 100).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Financial Analytics
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold">Total Income</h2>
          <p className="text-2xl font-bold text-green-600">
            ₹{income}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold">Total Expense</h2>
          <p className="text-2xl font-bold text-red-600">
            ₹{expense}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold">Balance</h2>
          <p className="text-2xl font-bold text-blue-600">
            ₹{balance}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold">Savings Rate</h2>
          <p className="text-2xl font-bold text-purple-600">
            {savingsRate}%
          </p>
        </div>
      </div>

      <button
        onClick={() => (window.location.href = "/dashboard")}
        className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default Analytics;