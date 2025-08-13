import React from "react";
import { Table } from "react-bootstrap";
import courses from "../data/courses.json";

const Courses = () => (
  <div>
    <h3 style={{ marginBottom: 12 }}>Courses</h3>
    <div className="table-wrap">
      <Table responsive bordered hover>
        <thead><tr><th>Course Id</th><th>Course Name</th><th>Credit Units</th><th>Student Grade</th><th>Grade Points</th><th>Status</th></tr></thead>
        <tbody>
          {courses.map(c => (
            <tr key={c.courseId}>
              <td>{c.courseId}</td><td>{c.name}</td><td>{c.creditUnits}</td><td>{c.studentGrade}</td><td>{c.gradePoints}</td><td>{c.completed ? "Completed" : "Ongoing"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  </div>
);
export default Courses;