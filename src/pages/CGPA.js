import React, { useState } from "react";
import coursesData from "../data/courses.json";
import { Card, Form, Button } from "react-bootstrap";

const CGPA = () => {
  const [courses, setCourses] = useState(coursesData.map(c => ({ ...c })));
  const computeCGPA = (list) => {
    let totalPoints = 0, totalCredits = 0;
    for (const c of list) {
      if (c.completed) {
        totalPoints += c.gradePoints * c.creditUnits;
        totalCredits += c.creditUnits;
      }
    }
    return totalCredits === 0 ? 0 : Math.round((totalPoints / totalCredits) * 100) / 100;
  };
  const cgpa = computeCGPA(courses);
  const toggleComplete = (id) => setCourses(prev => prev.map(c => c.courseId === id ? { ...c, completed: !c.completed } : c));
  const changeGP = (id, val) => setCourses(prev => prev.map(c => c.courseId === id ? { ...c, gradePoints: Number(val) } : c));
  return (
    <div>
      <h3 style={{ marginBottom: 12 }}>CGPA Calculator</h3>
      <Card className="widget-card">
        <Card.Body>
          <p className="text-muted">Current CGPA based on completed courses</p>
          <h2>{cgpa}</h2>
          <hr />
          {courses.map(c => (
            <div key={c.courseId} style={{ marginBottom: 10 }} className="d-flex align-items-center gap-2">
              <div style={{ minWidth: 160 }}><strong>{c.courseId}</strong> — {c.name} ({c.creditUnits} CU)</div>
              <Form.Check type="checkbox" label="Completed" checked={c.completed} onChange={() => toggleComplete(c.courseId)} />
              <Form.Control size="sm" style={{ width: 120 }} value={c.gradePoints} onChange={(e) => changeGP(c.courseId, e.target.value)} />
            </div>
          ))}
          <div style={{ marginTop: 14 }}><Button variant="primary">Save (demo)</Button></div>
        </Card.Body>
      </Card>
    </div>
  );
};
export default CGPA;