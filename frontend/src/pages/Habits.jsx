import { useNavigate } from "react-router-dom";
import { deleteHabitApi } from "../services/habitApi";
import { Plus, Trash2, Eye } from "lucide-react";

function Habits({ habits, setHabits }) {
  const navigate = useNavigate();

  const deleteHabit = async (id) => {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      try {
        await deleteHabitApi(id);
        setHabits((prev) => prev.filter((habit) => habit._id !== id));
      } catch (error) {
        console.error("Error deleting habit:", error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Habit Space 🌿</h1>
          <p className="text-slate-500 mt-2 text-base">Manage and shape your daily routines.</p>
        </div>
        <button
          onClick={() => navigate("/add-habit")}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition duration-200 shadow-sm hover:shadow-indigo-500/30 font-semibold text-sm transform hover:-translate-y-0.5"
        >
          <Plus className="w-4 h-4" /> Add Habit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-100 text-center col-span-full flex flex-col items-center justify-center">
            <div className="h-24 w-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
              <Plus className="h-10 w-10 text-indigo-400" />
            </div>
            <p className="text-slate-600 font-medium text-lg">No habits yet. Start building your routine!</p>
            <button onClick={() => navigate("/add-habit")} className="mt-4 text-indigo-600 font-semibold hover:underline">Create your first habit</button>
          </div>
        ) : (
          habits.map((habit) => (
            <div
              key={habit._id}
              className="group bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition duration-300 border border-slate-100 flex flex-col"
            >
              <div
                onClick={() => navigate(`/habit/${habit._id}`)}
                className="cursor-pointer flex-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: habit.color || "#6366f1" }}
                    ></span>
                    <h3 className="text-lg font-bold text-slate-800">{habit.name}</h3>
                  </div>
                  {habit.category && (
                    <span className="text-xs px-2.5 py-1 rounded-full font-semibold" style={{ backgroundColor: `${habit.color || "#6366f1"}15`, color: habit.color || "#6366f1" }}>
                      {habit.category}
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-500 mb-6 line-clamp-2 min-h-[40px]">
                  {habit.description || "No description provided"}
                </p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                      <span
                        key={day}
                        className={`w-8 h-8 flex items-center justify-center rounded-full text-xs font-semibold ${habit.targetDays.includes(day)
                          ? `text-white`
                          : "bg-slate-50 text-slate-300"
                          }`}
                        style={habit.targetDays.includes(day) ? { backgroundColor: habit.color || "#6366f1" } : {}}
                      >
                        {day.charAt(0)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-50 flex gap-3 transition-opacity">
                <button
                  onClick={() => navigate(`/habit/${habit._id}`)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 text-sm font-semibold transition"
                >
                  <Eye className="w-4 h-4" /> View
                </button>
                <button
                  onClick={() => deleteHabit(habit._id)}
                  className="flex items-center justify-center p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition"
                  title="Delete habit"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Habits;