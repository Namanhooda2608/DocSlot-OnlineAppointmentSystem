import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DoctorNavbar from "./DoctorNavbar";
import "./Styles.css";

function Doctor({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const role = sessionStorage.getItem("userRole");
    if (!sessionStorage.getItem("userName")) {
      navigate("/");
    } else if (role === "PATIENT") {
      navigate("/");
    } else if (role === "ADMIN") {
      navigate("/admin");
    } else if (role === "RECEPTIONIST") {
      navigate("/receiptionist");
    }
  }, [navigate]);

  return (
    <div>
      <DoctorNavbar />
      <main className="doctor-main-content">{children}</main>
    </div>
  );
}

export default Doctor;