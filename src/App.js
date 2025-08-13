import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import TopNavbar from "./components/TopNavbar";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import CGPA from "./pages/CGPA";
import Assignments from "./pages/Assignments";
import { Container } from "react-bootstrap";
import "./App.css";

function App() {
  const location = useLocation();
  const pathParts = location.pathname === "/" ? ["Home"] : ["Home", ...location.pathname.slice(1).split("/")];
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main">
        <TopNavbar breadcrumb={pathParts} />
        <Container fluid style={{ marginTop: 16 }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/cgpa" element={<CGPA />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Container>
      </div>
    </div>
  );
}
export default App;