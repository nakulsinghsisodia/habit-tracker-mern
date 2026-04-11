import React, { useState, useEffect, useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Today from "./pages/Today";
import Habits from "./pages/Habits";
import AddHabit from "./pages/AddHabit";
import HabitDetail from "./pages/HabitDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { AuthContext } from "./context/AuthContext";
import { getHabits } from "./services/habitApi";

function PrivateRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading session...</div>;
  return user ? children : <Navigate to="/login" />;
}

function PublicRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div>Loading session...</div>;
  return !user ? children : <Navigate to="/dashboard" />;
}

function App() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHabits = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const data = await getHabits();
        setHabits(data);
      } catch (error) {
        console.error("Error fetching habits:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHabits();
  }, [user]);

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading session...</div>;
  }

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      {user && <Navbar />}

      <main className={`flex-1 ${user ? "pt-20 px-8" : "p-0"}`}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />

          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                {loading ? <div>Loading habits...</div> : <Dashboard habits={habits} />}
              </PrivateRoute>
            }
          />
          <Route
            path="/today"
            element={
              <PrivateRoute>
                <Today habits={habits} setHabits={setHabits} />
              </PrivateRoute>
            }
          />
          <Route
            path="/habits"
            element={
              <PrivateRoute>
                <Habits habits={habits} setHabits={setHabits} />
              </PrivateRoute>
            }
          />
          <Route
            path="/add-habit"
            element={
              <PrivateRoute>
                <AddHabit habits={habits} setHabits={setHabits} />
              </PrivateRoute>
            }
          />
          <Route
            path="/habit/:id"
            element={
              <PrivateRoute>
                <HabitDetail habits={habits} />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>

      <footer className="mt-auto py-4 px-4 text-center text-xs text-slate-500 border-t border-slate-100/80 bg-slate-50/80">
        Developed by Nakul Singh Sisodia
      </footer>
    </div>
  );
}

export default App;