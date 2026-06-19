import { useEffect, useState } from "react";
import axios from "axios";

function Habits() {
  const [title, setTitle] = useState("");
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    const res = await axios.get("http://localhost:5000/api/habits");
    setHabits(res.data);
  };

  const addHabit = async () => {
    await axios.post("http://localhost:5000/api/habits", {
      title,
    });

    setTitle("");
    fetchHabits();
  };

  const toggleHabit = async (id) => {
    await axios.put(`http://localhost:5000/api/habits/${id}`);
    fetchHabits();
  };

  const deleteHabit = async (id) => {
    await axios.delete(`http://localhost:5000/api/habits/${id}`);
    fetchHabits();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-xl shadow max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Financial Habits ✅
        </h1>

        <div className="bg-indigo-100 p-4 rounded-xl mb-6">
  <h2 className="text-xl font-bold">
    Daily Habit Progress
  </h2>

  <p>
    Complete your financial habits every day to
    improve savings.
  </p>
</div>

        <input
          type="text"
          placeholder="New Habit"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded mb-3"
        />

        <button
          onClick={addHabit}
          className="bg-indigo-600 text-white px-4 py-3 rounded w-full"
        >
          Add Habit
        </button>

        <div className="mt-6">
          {habits.map((habit) => (
            <div
              key={habit._id}
              className="flex justify-between items-center border rounded p-3 mb-2"
            >
              <span>
                {habit.completed ? "✅" : "⬜"} {habit.title}
              </span>

              <div>
                <button
                  onClick={() => toggleHabit(habit._id)}
                  className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                >
                  Toggle
                </button>

                <button
  onClick={() => (window.location.href = "/dashboard")}
  className="w-full bg-blue-600 text-white p-3 rounded mt-4"
>
  Back to Dashboard
</button>

                <button
                  onClick={() => deleteHabit(habit._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Habits;