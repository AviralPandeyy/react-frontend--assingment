import React from "react";
import { Row, Col, Card } from "react-bootstrap";
import courses from "../data/courses.json";
import assignments from "../data/assignments.json";

const Dashboard = () => {
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.completed).length;
  const ongoingAssignments = assignments.filter(a => a.status === "Ongoing").length;

  return (
    <div>
      <h3 style={{ marginBottom: 12 }}>Dashboard</h3>
      <Row className="g-3">
        <Col md={4}>
          <Card className="widget-card"><Card.Body><div className="text-muted">Total Courses</div><h2>{totalCourses}</h2></Card.Body></Card>
        </Col>
        <Col md={4}>
          <Card className="widget-card"><Card.Body><div className="text-muted">Completed Courses</div><h2>{completedCourses}</h2></Card.Body></Card>
        </Col>
        <Col md={4}>
          <Card className="widget-card"><Card.Body><div className="text-muted">Ongoing Assignments</div><h2>{ongoingAssignments}</h2></Card.Body></Card>
        </Col>
      </Row>
    </div>
  );
};
export default Dashboard;