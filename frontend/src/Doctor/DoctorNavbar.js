import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import "react-toastify/dist/ReactToastify.css";
import "./Styles.css";

function DoctorNavbar() {
  const navigate = useNavigate();
  const doctorName = sessionStorage.getItem("userName");

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div>
      <Navbar expand="lg" className="px-4 custom-navbar">
        <Container fluid>
          <Navbar.Brand className="docslot-brand-admin" onClick={handleGoHome} style={{ cursor: 'pointer' }}>
            <span className="brand-mark-admin">D</span>
            <span className="logo-style-admin">DocSlot</span>
            <span className="doctor-label">(Doctor)</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto d-flex align-items-center gap-3">
              <span className="admin-badge">
                <FaUserCircle />
                {doctorName || "Doctor"}
              </span>
              <Button variant="danger" className="logout-btn" onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <ToastContainer />
    </div>
  );
}

export default DoctorNavbar;
