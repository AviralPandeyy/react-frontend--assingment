import React, { useState } from "react";
import { Row, Col, Dropdown, Modal, Form, Button } from "react-bootstrap";

const TopNavbar = ({ breadcrumb = ["Home"] }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <div className="topbar d-flex align-items-center justify-content-between">
        <Row className="w-100 align-items-center">
          <Col>
            <div>
              <small className="text-muted">Breadcrumb</small>
              <div style={{ fontWeight: 600 }}>
                {breadcrumb.join(" / ")}
              </div>
            </div>
          </Col>
          <Col xs="auto">
            <Dropdown align="end">
              <Dropdown.Toggle variant="light" id="user-menu" style={{ borderRadius: 24 }}>
                <img alt="user" src={`https://api.dicebear.com/6.x/initials/svg?seed=Student`} style={{ width: 28, height: 28, marginRight: 8 }} />
                Student
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => setShowProfile(true)}>Edit Profile</Dropdown.Item>
                <Dropdown.Item onClick={() => setShowPassword(true)}>Change Password</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={() => alert("Logged out (demo)")}>Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </Col>
        </Row>
      </div>

      <Modal show={showProfile} onHide={() => setShowProfile(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Personal Data</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Full Name</Form.Label>
              <Form.Control placeholder="John Doe" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="student@example.com" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Phone</Form.Label>
              <Form.Control placeholder="+91 98765 43210" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowProfile(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { setShowProfile(false); alert("Saved (demo)"); }}>Save</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showPassword} onHide={() => setShowPassword(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Change Password</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Current Password</Form.Label>
              <Form.Control type="password" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>New Password</Form.Label>
              <Form.Control type="password" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Confirm New Password</Form.Label>
              <Form.Control type="password" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPassword(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { setShowPassword(false); alert("Password changed (demo)"); }}>Change</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default TopNavbar;