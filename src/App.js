import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Login from "./pages/login";
import Home from "./pages/Home";
import Projects from "./pages/projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <div style={{ 
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}
        <main style={{ flex: 1, padding: '20px' }}>
          <Routes>
            <Route 
              path="/login" 
              element={isLoggedIn ? <Navigate to="/home" /> : <Login setIsLoggedIn={setIsLoggedIn} />}
            />
            <Route
              path="/home"
              element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
            />
            <Route
              path="/projects"
              element={isLoggedIn ? <Projects /> : <Navigate to="/login" />}
            />
            <Route
              path="/project/:id"
              element={isLoggedIn ? <ProjectDetail /> : <Navigate to="/login" />}
            />
            <Route
              path="/contact"
              element={isLoggedIn ? <Contact /> : <Navigate to="/login" />}
            />
            <Route 
              path="*" 
              element={<Navigate to="/login" />} 
            />
          </Routes>
        </main>
        {isLoggedIn && <Footer />}
      </div>
    </Router>
  );
}

export default App;
