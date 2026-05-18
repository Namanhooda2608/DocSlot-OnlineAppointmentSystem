import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';
import "./Styles.css";

function AdminNavbar() {
  const navigate = useNavigate();
  const isAdmin = sessionStorage.getItem("userRole")?.includes("ROLE_ADMIN");

  const handleLogout = () => {
    sessionStorage.clear();
    toast.success("Logged out successfully");
    navigate('/');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <>
      <Navbar variant="light" expand="lg" className="px-4 custom-navbar">
        <Container fluid>
          <Navbar.Brand className="docslot-brand-admin" onClick={handleGoHome} style={{ cursor: 'pointer' }}>
            <span className="brand-mark-admin">D</span>
            <span className="logo-style-admin">DocSlot</span>
            {isAdmin && <span className="admin-label">(Admin)</span>}
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto align-items-center gap-3">
              <span className="admin-badge">
                <FaUserCircle />
                ADMIN
              </span>
              <Button
                variant="danger"
                className="logout-btn"
                onClick={handleLogout}
              >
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

export default AdminNavbar;
