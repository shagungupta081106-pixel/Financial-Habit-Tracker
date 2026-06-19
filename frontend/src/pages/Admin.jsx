import { useEffect, useState } from "react";
import axios from "axios";

function Admin() {
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [goals, setGoals] = useState(0);
  const [habits, setHabits] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const incomeRes = await axios.get("http://localhost:5000/api/income");
    const expenseRes = await axios.get("http://localhost:5000/api/expense");
    const goalsRes = await axios.get("http://localhost:5000/api/goals");
    const habitsRes = await axios.get("http://localhost:5000/api/habits");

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
    setGoals(goalsRes.data.length);
    setHabits(habitsRes.data.length);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard 👨‍💼
      </h1>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded shadow">
          <h2>Total Income</h2>
          <p className="text-2xl font-bold text-green-600">
            ₹{income}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow mt-6">
  <h2 className="text-xl font-bold mb-3">
    Project Overview
  </h2>

  <p>Total Income Recorded: ₹{income}</p>
  <p>Total Expense Recorded: ₹{expense}</p>
  <p>Goals Created: {goals}</p>
  <p>Habits Added: {habits}</p>
</div>

        <div className="bg-white p-5 rounded shadow">
          <h2>Total Expense</h2>
          <p className="text-2xl font-bold text-red-600">
            ₹{expense}
          </p>
        </div>
        <button
  onClick={() => (window.location.href = "/dashboard")}
  className="bg-blue-600 text-white px-4 py-2 rounded mt-6"
>
  Back to Dashboard
</button>

        <div className="bg-white p-5 rounded shadow">
          <h2>Total Goals</h2>
          <p className="text-2xl font-bold text-yellow-600">
            {goals}
          </p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <h2>Total Habits</h2>
          <p className="text-2xl font-bold text-indigo-600">
            {habits}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Admin;