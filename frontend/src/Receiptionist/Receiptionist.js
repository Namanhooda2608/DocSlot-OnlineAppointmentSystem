import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { FaUserPlus, FaUsers, FaBars, FaTimes } from "react-icons/fa";

import ReceiptionistNavbar from "./ReceiptionistNavbar";
import "./Styles_new.css";

function Receiptionist({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSidebar, setShowSidebar] = useState(false);

  useEffect(() => {
    const role = sessionStorage.getItem("userRole");
    if (!sessionStorage.getItem("userName")) {
      navigate("/");
    } else if (role === "DOCTOR") {
      navigate("/doctor");
    } else if (role === "PATIENT") {
      navigate("/");
    } else if (role === "ADMIN") {
      navigate("/admin");
    } else if (role === "RECEPTIONIST") {
      navigate("/receiptionist");
    }
  }, [navigate]);

  // Auto close sidebar on route change
  useEffect(() => {
    setShowSidebar(false);
  }, [location.pathname]);

  return (
    <>
      <ReceiptionistNavbar />
      <div className="layout-container receptionist-layout-container">
        {/* Mobile Sidebar Toggle - Show Menu or Close Button */}
        <button
          className="btn sidebar-toggle d-md-none"
          type="button"
          aria-expanded={showSidebar}
          aria-controls="receptionist-sidebar"
          onClick={() => setShowSidebar(!showSidebar)}
        >
          {showSidebar ? <FaTimes /> : <FaBars />}
          {showSidebar ? "Close" : "Menu"}
        </button>

        {/* Sidebar */}
        <aside
          id="receptionist-sidebar"
          className={`sidebar bg-light ${
            showSidebar ? "open" : ""
          }`}
        >
          {/* <div className="sidebar-header">
            Receptionist
          </div> */}
          <nav className="sidebar-nav mt-4">
            <NavLink
              to="/receiptionist/addPatient"
              className={({ isActive }) =>
                isActive
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
            >
              <FaUserPlus className="icon" /> Add Patient
            </NavLink>
            <NavLink
              to="/receiptionist/viewPatients"
              className={({ isActive }) =>
                isActive
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
            >
              <FaUsers className="icon" /> View Patients
            </NavLink>
          </nav>
        </aside>

        {/* Main content */}
        <div className="main-content">{children}</div>
      </div>
    </>
  );
}

export default Receiptionist;