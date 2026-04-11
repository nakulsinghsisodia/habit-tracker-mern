import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createHabit } from "../services/habitApi";
import { Save, X } from "lucide-react";

function AddHabit({ habits, setHabits }) {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDays, setSelectedDays] = useState(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [selectedColor, setSelectedColor] = useState("#6366f1");

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const colors = ["#6366f1", "#22c55e", "#ec4899", "#f59e0b", "#ef4444", "#06b6d4", "#8b5cf6", "#14b8a6"];

  const existingCategories = [...new Set(habits.map((h) => h.category).filter(Boolean))];

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const addHabit = async () => {
    if (!name.trim()) return alert("Habit name is required");
    if (selectedDays.length === 0) return alert("Select at least one day");

    const finalCategory = selectedCategory === "new" ? newCategory.trim() : (selectedCategory || "General");
    if (selectedCategory === "new" && !newCategory.trim()) return alert("Enter new category name");

    const newHabit = {
      name,
      description,
      category: finalCategory,
      targetDays: selectedDays,
      color: selectedColor,
    };

    try {
      const savedHabit = await createHabit(newHabit);
      setHabits((prev) => [...prev, savedHabit]);
      navigate("/habits");
    } catch (error) {
      console.error(error);
      alert("Failed to add habit");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-3 sm:px-6 py-6 sm:py-8 w-full overflow-x-hidden">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight break-words">
            Create a New Habit ✨
          </h1>
          <p className="text-slate-500 mt-2 text-base">Design your routine for a better tomorrow.</p>
        </div>

        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-sm border border-slate-100 p-5 sm:p-10">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Habit Name</label>
              <input
                type="text"
                placeholder="e.g. Read 10 Pages..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 placeholder-slate-400 bg-slate-50/50 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description <span className="text-slate-400 font-normal">(Optional)</span></label>
              <textarea
                placeholder="Why is it important? What's the plan?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 placeholder-slate-400 bg-slate-50/50 transition-all min-h-[100px] resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 bg-white cursor-pointer"
                >
                  <option value="">Select Category...</option>
                  {existingCategories.map((c, i) => <option key={i} value={c}>{c}</option>)}
                  <option value="new">+ Create New</option>
                </select>
              </div>

              {selectedCategory === "new" && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">New Category Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Health, Learning"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 bg-slate-50/50"
                  />
                </div>
              )}
            </div>

            <div className="pt-2">
              <label className="block text-sm font-semibold text-slate-700 mb-3">Color Label</label>
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`w-9 h-9 rounded-full ring-offset-2 transition-all ${selectedColor === color ? 'ring-2' : 'hover:scale-110'}`}
                    style={{ backgroundColor: color, ringColor: color }}
                  />
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-semibold text-slate-700">Target Days</label>
                <div className="text-xs text-slate-500">{selectedDays.length}/7 Selected</div>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap">
                {days.map((day) => {
                  const isSelected = selectedDays.includes(day);
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => toggleDay(day)}
                      className={`sm:flex-1 sm:min-w-[70px] py-2.5 rounded-xl text-sm font-bold transition-all transform ${
                        isSelected
                          ? "text-white shadow-md shadow-indigo-500/20 scale-[1.02]"
                          : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700"
                      }`}
                      style={isSelected ? { backgroundColor: selectedColor } : {}}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                type="button"
                onClick={addHabit}
                className="w-full sm:flex-1 bg-indigo-600 outline-none hover:bg-indigo-700 text-white py-3.5 rounded-xl font-semibold shadow-sm hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 min-h-[48px]"
              >
                <Save className="w-5 h-5 shrink-0" /> Save Habit
              </button>
              <button
                type="button"
                onClick={() => navigate("/habits")}
                className="w-full sm:w-auto sm:min-w-[7.5rem] py-3.5 px-6 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all flex items-center justify-center gap-2 min-h-[48px]"
              >
                <X className="w-5 h-5 shrink-0" /> Cancel
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AddHabit;