

import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./context/AuthContext";
import StudyScheduling from "./pages/StudyScheduling";
import TaskManagement from "./pages/TaskManagement";
import Reminders from "./pages/Reminders"; // adjust path
import SubjectResourceManagement from "./pages/SubjectResourceManagement"; 
import ProgressTracking from "./pages/ProgressTracking"; 




// Inside <Routes>




export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/study-scheduling" element={<StudyScheduling />} />
        <Route path="/taskmanagement" element={<TaskManagement />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/subject-resource-management" element={<SubjectResourceManagement />} />
          <Route path="/progress-tracking" element={<ProgressTracking />} />



        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="/register"
          element={!user ? <Register /> : <Navigate to="/dashboard" />}
        />
      </Routes>
    </>
  );
}

