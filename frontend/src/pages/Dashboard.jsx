import React from "react";
import { CheckCircle2, TrendingUp, Target, Activity } from "lucide-react";

function Dashboard({ habits = [] }) {
  const todayDate = new Date().toISOString().split("T")[0];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const todayDay = days[new Date().getDay()];

  const todayHabits = habits.filter((habit) => habit.targetDays.includes(todayDay));
  const totalHabits = habits.length;

  const totalCompletions = habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);
  const bestStreak = Math.max(...habits.map((h) => h.completedDates.length), 0);

  const completedToday = todayHabits.reduce((acc, habit) => {
    return habit.completedDates.includes(todayDate) ? acc + 1 : acc;
  }, 0);

  const pendingToday = todayHabits.length - completedToday;
  const completionRate = todayHabits.length === 0 ? 0 : Math.round((completedToday / todayHabits.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 px-4 sm:px-6 lg:px-8 py-8 w-full max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          Build Better Habits <span className="text-indigo-500">🌱</span>
        </h1>
        <p className="text-slate-500 mt-2 text-base max-w-2xl">
          Stay consistent, track your progress, and become your best self.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total</h3>
            <Activity className="h-5 w-5 text-indigo-500" />
          </div>
          <p className="text-4xl font-bold text-slate-800">{totalHabits}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Done Today</h3>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="text-4xl font-bold text-slate-800">{completedToday}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Best Streak</h3>
            <TrendingUp className="h-5 w-5 text-orange-500" />
          </div>
          <p className="text-4xl font-bold text-slate-800">
            {bestStreak} <span className="text-lg text-slate-400 font-medium">days</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Completions</h3>
            <Target className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-4xl font-bold text-slate-800">{totalCompletions}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Quick Insights */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            Insight Overview ⚡
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-indigo-50/50 rounded-2xl p-5 border border-indigo-50">
              <p className="text-indigo-600/80 text-sm font-medium">Completion Rate</p>
              <div className="flex items-end gap-2 mt-2">
                <p className="text-3xl font-bold text-indigo-700">{completionRate}%</p>
              </div>
            </div>

            <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-50">
              <p className="text-emerald-600/80 text-sm font-medium">Habits Done Today</p>
              <p className="text-3xl font-bold text-emerald-700 mt-2">{completedToday}</p>
            </div>

            <div className="bg-pink-50/50 rounded-2xl p-5 border border-pink-50">
              <p className="text-pink-600/80 text-sm font-medium">Pending Habits</p>
              <p className="text-3xl font-bold text-pink-700 mt-2">{pendingToday}</p>
            </div>

            <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-50">
              <p className="text-amber-600/80 text-sm font-medium">Focus Level</p>
              <p className="text-3xl font-bold text-amber-700 mt-2">
                {completionRate > 70 ? "High" : completionRate > 30 ? "Medium" : "Low"}
              </p>
            </div>
          </div>

          {/* Motivation Card */}
          <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg shadow-indigo-500/20 relative overflow-hidden transition-all hover:scale-[1.01]">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-10 w-20 h-20 bg-white opacity-10 rounded-full blur-xl"></div>
            <h2 className="text-xl font-extrabold mb-2 relative z-10">Stay Consistent 💪</h2>
            <p className="text-sm text-indigo-50 font-medium relative z-10">
              Small habits repeated daily lead to big changes. Keep going, you're building something powerful.
            </p>
          </div>
        </div>

        {/* Today Preview */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center justify-between">
            <span>Today's Progress</span>
            <span className="text-sm font-medium px-3 py-1 bg-slate-100 text-slate-600 rounded-full">{todayHabits.length} Tasks</span>
          </h2>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {todayHabits.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 py-10">
                <CheckCircle2 className="h-12 w-12 mb-3 opacity-20" />
                <p className="text-sm">No habits scheduled for today.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todayHabits.map((habit) => {
                  const isDone = habit.completedDates.includes(todayDate);
                  return (
                    <div key={habit._id} className="flex items-center justify-between bg-slate-50/80 hover:bg-slate-50 p-4 rounded-2xl border border-slate-100 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: habit.color || "#6366f1" }}></span>
                        <span className={`font-medium ${isDone ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                          {habit.name}
                        </span>
                      </div>
                      {isDone ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-slate-300"></div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;