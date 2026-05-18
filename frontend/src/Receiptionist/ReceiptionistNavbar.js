import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { Navbar, Container, Nav, Button, Badge } from "react-bootstrap";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Styles.css";

function ReceiptionistNavbar() {
  const navigate = useNavigate();
  const receptionistName = sessionStorage.getItem("userName");

  const handleLogout = () => {
    sessionStorage.clear();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <>
      <Navbar expand="lg" className="custom-navbar px-4">
        <Container fluid>
          <Navbar.Brand className="docslot-brand-admin" onClick={handleGoHome} style={{ cursor: 'pointer' }}>
            <span className="brand-mark-admin">D</span>
            <span className="logo-style-admin">DocSlot</span>
            <span className="receptionist-label">(Receptionist)</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="recep-nav" />
          <Navbar.Collapse id="recep-nav">
            <Nav className="ms-auto align-items-center gap-3">
              <span className="admin-badge">
                <FaUserCircle />
                RECEPTIONIST
              </span>
              <Button variant="danger" className="logout-btn" onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <ToastContainer />
    </>
  );
}

export default ReceiptionistNavbar;