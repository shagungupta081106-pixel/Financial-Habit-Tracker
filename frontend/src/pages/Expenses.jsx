import { useState, useEffect } from "react";
import axios from "axios";

function Expenses() {
  const [expense, setExpense] = useState("");
  const [expenseList, setExpenseList] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/expense"
      );

      setExpenseList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addExpense = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/expense",
        {
          amount: expense,
        }
      );

      alert("Expense Saved Successfully");

      setExpense("");

      fetchExpenses();
    } catch (error) {
      console.log(error);
      alert("Failed to Save Expense");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Expense Tracker
        </h1>

        <input
          type="number"
          placeholder="Enter Expense Amount"
          value={expense}
          onChange={(e) => setExpense(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={addExpense}
          className="w-full bg-red-600 text-white p-3 rounded"
        >
          Add Expense
        </button>

        <button
          onClick={() => (window.location.href = "/dashboard")}
          className="w-full bg-blue-600 text-white p-3 rounded mt-3"
        >
          Back to Dashboard
        </button>

        <h2 className="text-xl font-bold mt-6 mb-3">
          Expense History
        </h2>

        {expenseList.map((item) => (
  <div
    key={item._id}
    className="border p-3 rounded mb-2 bg-gray-50 flex justify-between items-center"
  >
    <span>₹{item.amount}</span>

    <button
      onClick={async () => {
        try {
          await axios.delete(
            `http://localhost:5000/api/expense/${item._id}`
          );

          alert("Expense Deleted");

          fetchExpenses();
        } catch (error) {
          console.log(error);
        }
      }}
      className="bg-red-600 text-white px-3 py-1 rounded"
    >
      Delete
    </button>
  </div>
))}
      </div>
    </div>
  );
}

export default Expenses;