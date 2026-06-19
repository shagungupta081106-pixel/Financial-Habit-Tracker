import { useEffect, useState } from "react";
import axios from "axios";

function Goals() {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    const res = await axios.get("http://localhost:5000/api/goals");
    setGoals(res.data);
  };

  const addGoal = async () => {
    await axios.post("http://localhost:5000/api/goals", {
      title,
      targetAmount,
    });

    setTitle("");
    setTargetAmount("");
    fetchGoals();
  };

  const deleteGoal = async (id) => {
    await axios.delete(`http://localhost:5000/api/goals/${id}`);
    fetchGoals();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-xl shadow max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Savings Goals 🎯
        </h1>

        <input
          type="text"
          placeholder="Goal Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded mb-3"
        />

        <input
          type="number"
          placeholder="Target Amount"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          className="w-full border p-3 rounded mb-3"
        />

        <button
          onClick={addGoal}
          className="bg-yellow-600 text-white px-4 py-3 rounded w-full"
        >
          Add Goal
        </button>

        <div className="mt-6">
          {goals.map((goal) => (
            <div
              key={goal._id}
              className="bg-gray-50 border rounded p-4 mb-3"
            >
              <h3 className="font-bold text-lg">
                {goal.title}
              </h3>

              <p>Target: ₹{goal.targetAmount}</p>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-3">
  <div
    className="bg-yellow-500 h-4 rounded-full"
    style={{ width: "50%" }}
  ></div>
</div>

<p className="mt-2 text-sm text-gray-600">
  Progress: 50%
</p>
<button
  onClick={() => (window.location.href = "/dashboard")}
  className="w-full bg-blue-600 text-white p-3 rounded mt-4"
>
  Back to Dashboard
</button>

              <button
                onClick={() => deleteGoal(goal._id)}
                className="mt-2 bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Goals;