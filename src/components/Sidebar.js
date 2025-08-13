import React from "react";
import { Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const loc = useLocation();
  const active = (p) => (loc.pathname === p ? "active" : "");
  return (
    <div className="sidebar d-flex flex-column">
      <h4 style={{ fontWeight: 700, marginBottom: "1rem" }}>UniPortal</h4>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/" className={`nav-link ${active("/")}`}>Dashboard</Nav.Link>
        <Nav.Link as={Link} to="/courses" className={`nav-link ${active("/courses")}`}>Courses</Nav.Link>
        <Nav.Link as={Link} to="/cgpa" className={`nav-link ${active("/cgpa")}`}>CGPA</Nav.Link>
        <Nav.Link as={Link} to="/assignments" className={`nav-link ${active("/assignments")}`}>Assignments</Nav.Link>
      </Nav>
      <div style={{ marginTop: "auto", fontSize: 13, opacity: 0.9 }}>
        <hr style={{ borderColor: "rgba(255,255,255,0.12)" }} />
        <div>Logged in as</div>
        <div style={{ fontWeight: 600 }}>student@example.com</div>
      </div>
    </div>
  );
};
export default Sidebar;