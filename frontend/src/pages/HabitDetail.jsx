import { useParams, useNavigate } from "react-router-dom";

function HabitDetail({ habits }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const habit = habits.find((h) => h._id === id);

  if (!habit) {
    return (
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-pink-50 px-8 pt-8 pb-10">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-md border border-gray-100 p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Habit Not Found 😕
          </h1>
          <p className="text-gray-500 mb-6">
            The habit you're looking for does not exist.
          </p>
          <button
            onClick={() => navigate("/habits")}
            className="bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 transition duration-200"
          >
            Back to Habits
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-pink-50 px-8 pt-8 pb-10">
      <div className="max-w-4xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/habits")}
          className="mb-6 text-indigo-600 font-medium hover:text-indigo-700 transition"
        >
          ← Back to Habits
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <span
                className="w-5 h-5 rounded-full"
                style={{ backgroundColor: habit.color || "#6366f1" }}
              ></span>

              <div>
                <h1 className="text-4xl font-extrabold text-gray-800">
                  {habit.name}
                </h1>
                <p className="text-gray-500 mt-2">
                  {habit.description || "No description provided"}
                </p>
              </div>
            </div>

            {habit.category && (
              <span
                className="text-sm px-4 py-2 rounded-full font-medium w-fit"
                style={{
                  backgroundColor: `${habit.color || "#6366f1"}20`,
                  color: habit.color || "#6366f1",
                }}
              >
                {habit.category}
              </span>
            )}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm text-gray-400 mb-2">Created On</p>
              <p className="text-xl font-semibold text-gray-800">
                {habit.createdAt.split("T")[0]}
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-sm text-gray-400 mb-2">Total Completions</p>
              <p className="text-xl font-semibold text-gray-800">
                {habit.completedDates.length}
              </p>
            </div>
          </div>

          {/* Target Days */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Target Days 📅
            </h2>

            <div className="flex flex-wrap gap-3">
              {habit.targetDays.map((day, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: `${habit.color || "#6366f1"}15`,
                    color: habit.color || "#6366f1",
                  }}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          {/* Completion History */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Completion History ✅
            </h2>

            {habit.completedDates.length === 0 ? (
              <div className="bg-gray-50 rounded-2xl p-6 text-gray-500">
                No completions yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {habit.completedDates.map((date, index) => (
                  <div
                    key={index}
                    className="rounded-2xl p-4 border border-gray-100 shadow-sm bg-white"
                  >
                    <p className="text-gray-700 font-medium">{date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HabitDetail;