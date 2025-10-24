import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import Header from "./component/Header";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import AddStudent from "./pages/AddStudent";
import { student as initialStudents } from "./models/student";

export default function AppWrapper() {
  return <App />;
}

function App() {
  const [username, setUsername] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [students, setStudents] = useState([]);

  // Load students from localStorage OR initialize with static data.
  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students") || "null");
    if (savedStudents && savedStudents.length > 0) {
      const merged = [...initialStudents];
      savedStudents.forEach( s => {
        if (!merged.find( m => m.id === s.id)) merged.push(s);
      });
      setStudents(merged);
    } else {
      setStudents(initialStudents);
      localStorage.setItem("students", JSON.stringify(initialStudents));
    }
  }, []);

  // Save students when updated
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Restore login state
  useEffect(() => {
    const savedUsername = localStorage.getItem("username");
    const savedLoggedIn = localStorage.getItem("loggedIn") === "true";
    if (savedUsername) setUsername(savedUsername);
    if (savedLoggedIn) setLoggedIn(true);
  }, []);

  // Save login state
  useEffect(() => {
    localStorage.setItem("username", username);
    localStorage.setItem("loggedIn", loggedIn);
  }, [username, loggedIn]);

  function handleLogin(e) {
    e.preventDefault();
    if (username.trim() !== "") setLoggedIn(true);
  }

  function handleLogout() {
    setLoggedIn(false);
    setUsername("");
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("username");
  }

  function handleAddStudent(student) {
    setStudents((prev) => [...prev, student]);
  }

  function handleUpdateStudent(student) {
    setStudents((prev) =>
      prev.map((s) => (s.id === student.id ? student : s))
    );
  }

  function handleDeleteStudent(id) {
    if (!window.confirm("Delete this attendance record?")) return;
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <Router>
      <Header loggedIn={loggedIn} onLogout={handleLogout} />

      {!loggedIn ? (
        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
          />
          <button type="submit">Login</button>
        </form>
      ) : (
        <MainAppArea
          students={students}
          onAdd={handleAddStudent}
          onUpdate={handleUpdateStudent}
          onDelete={handleDeleteStudent}
        />
      )}
    </Router>
  );
}

function MainAppArea({ students, onAdd, onUpdate, onDelete }) {
  const navigate = useNavigate();

  function handleEdit(student) {
    navigate("/add", { state: { student } });
  }

  return (
    <div>
      <nav className="nav">
        <Link to="/">Dashboard</Link> | <Link to="/add">Add Student</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              students={students}
              onDelete={onDelete}
              onEdit={handleEdit}
            />
          }
        />
        <Route
          path="/add"
          element={<AddStudent onAdd={onAdd} onUpdate={onUpdate} />}
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

