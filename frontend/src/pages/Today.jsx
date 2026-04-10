import React from "react";
import { toggleHabitDoneApi } from "../services/habitApi";
import { Check, Clock } from "lucide-react";

function Today({ habits, setHabits }) {
  const todayDate = new Date().toISOString().split("T")[0];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayDay = days[new Date().getDay()];

  const todayHabits = habits.filter((habit) => habit.targetDays.includes(todayDay));

  const toggleDone = async (id) => {
    try {
      const updatedHabit = await toggleHabitDoneApi(id);
      setHabits((prev) => prev.map((habit) => (habit._id === id ? updatedHabit : habit)));
    } catch (error) {
      console.error("Error updating habit:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">

      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center sm:justify-start gap-3">
          Today's Focus ✨
        </h1>
        <p className="text-slate-500 mt-2 text-base max-w-2xl mx-auto sm:mx-0">
          Stay consistent with your daily goals and complete the habits that move you forward.
        </p>
      </div>

      {todayHabits.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-100 text-center flex flex-col items-center justify-center">
          <div className="h-20 w-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
            <Check className="h-10 w-10 text-emerald-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">All Caught Up!</h2>
          <p className="text-slate-500 text-sm">You have no tasks scheduled for today. Enjoy your day!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todayHabits.map((habit) => {
            const isDone = habit.completedDates.includes(todayDate);

            return (
              <div
                key={habit._id}
                className={`group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border ${isDone ? 'border-emerald-100 bg-emerald-50/10' : 'border-slate-100'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full shadow-sm"
                      style={{ backgroundColor: habit.color || "#6366f1" }}
                    ></span>
                    <h3 className={`text-lg font-bold ${isDone ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                      {habit.name}
                    </h3>
                  </div>
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
                    style={{
                      backgroundColor: `${habit.color || "#6366f1"}15`,
                      color: habit.color || "#6366f1",
                    }}
                  >
                    {habit.category}
                  </span>
                </div>

                <p className={`text-sm mb-6 line-clamp-2 ${isDone ? 'text-slate-400' : 'text-slate-500'}`}>
                  {habit.description || "No description provided"}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    {isDone ? (
                      <span className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                        <Check className="w-3.5 h-3.5" /> Completed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                        <Clock className="w-3.5 h-3.5" /> Pending
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => toggleDone(habit._id)}
                    className={`h-10 w-10 sm:w-auto sm:px-4 rounded-xl flex items-center justify-center transition-all ${isDone
                      ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-500/20"
                      }`}
                  >
                    <span className="hidden sm:inline text-sm font-semibold">{isDone ? "Undo" : "Mark Done"}</span>
                    <Check className={`sm:hidden h-5 w-5 ${isDone ? 'opacity-50' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Today;