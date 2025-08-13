import React, { useState, useMemo } from "react";
import { Table, Form, Row, Col, Badge } from "react-bootstrap";
import assignmentsData from "../data/assignments.json";
import courses from "../data/courses.json";

const Assignments = () => {
  const [filters, setFilters] = useState({ courseId: "", assignmentId: "", status: "" });
  const filtered = useMemo(() => assignmentsData.filter(a => {
    if (filters.courseId && !a.courseId.toLowerCase().includes(filters.courseId.toLowerCase())) return false;
    if (filters.assignmentId && !a.assignmentId.toLowerCase().includes(filters.assignmentId.toLowerCase())) return false;
    if (filters.status && a.status !== filters.status) return false;
    return true;
  }), [filters]);

  return (
    <div>
      <h3 style={{ marginBottom: 12 }}>Assignments</h3>
      <Row className="g-2" style={{ marginBottom: 12 }}>
        <Col md={3}><Form.Control placeholder="Filter by Course Id" value={filters.courseId} onChange={(e) => setFilters({...filters, courseId: e.target.value})} /></Col>
        <Col md={3}><Form.Control placeholder="Filter by Assignment Id" value={filters.assignmentId} onChange={(e) => setFilters({...filters, assignmentId: e.target.value})} /></Col>
        <Col md={3}>
          <Form.Select value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
            <option value="">All Status</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </Form.Select>
        </Col>
      </Row>
      <div className="table-wrap">
        <Table responsive hover>
          <thead><tr><th>Assignment Id</th><th>Course</th><th>Title</th><th>Due Date</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.assignmentId}>
                <td>{a.assignmentId}</td>
                <td>{a.courseId} — {(courses.find(c => c.courseId === a.courseId) || {}).name || ""}</td>
                <td>{a.title}</td>
                <td>{a.dueDate}</td>
                <td>{a.status === "Completed" ? <Badge bg="success">Completed</Badge> : <Badge bg="warning">Ongoing</Badge>}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={5} className="text-center text-muted">No assignments matched the filters.</td></tr>}
          </tbody>
        </Table>
      </div>
    </div>
  );
};
export default Assignments;