import { useState, useEffect } from "react";
import axios from "axios";

function Income() {
  const [income, setIncome] = useState("");
  const [incomeList, setIncomeList] = useState([]);

  useEffect(() => {
    fetchIncome();
  }, []);

  const fetchIncome = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/income"
      );

      setIncomeList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addIncome = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/income",
        {
          amount: income,
        }
      );

      alert("Income Saved Successfully");

      setIncome("");

      fetchIncome();
    } catch (error) {
      console.log(error);
      alert("Failed to Save Income");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Income Tracker
        </h1>

        <input
          type="number"
          placeholder="Enter Income Amount"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="w-full border p-3 rounded mb-4"
        />

        <button
          onClick={addIncome}
          className="w-full bg-green-600 text-white p-3 rounded"
        >
          Add Income
        </button>

        <button
          onClick={() => (window.location.href = "/dashboard")}
          className="w-full bg-blue-600 text-white p-3 rounded mt-3"
        >
          Back to Dashboard
        </button>

        <h2 className="text-xl font-bold mt-6 mb-3">
          Income History
        </h2>

        {incomeList.map((item) => (
  <div
    key={item._id}
    className="border p-3 rounded mb-2 bg-gray-50 flex justify-between items-center"
  >
    <span>₹{item.amount}</span>

    <button
      onClick={async () => {
        try {
          await axios.delete(
            `http://localhost:5000/api/income/${item._id}`
          );

          alert("Income Deleted");

          fetchIncome();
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

export default Income;