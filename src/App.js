import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import JobList from "./components/JobList";
import PostJob from "./components/PostJob";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Header user={user} setUser={setUser} />  {/* Always visible */}
      <div className="container my-4">
        <Routes>
          {/* Default route */}
          <Route
            path="/"
            element={user ? <Navigate to="/jobs" /> : <Navigate to="/login" />}
          />

          {/* Auth routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setUser={setUser} />} />

          {/* Protected routes */}
          <Route
            path="/jobs"
            element={user ? <JobList /> : <Navigate to="/login" />}
          />
          <Route
            path="/post-job"
            element={user ? <PostJob /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
      <Footer /> {/* Always visible */}
    </Router>
  );
}

export default App;