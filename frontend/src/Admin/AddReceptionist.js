import { useFormik } from "formik";
import React, { useState, useEffect } from "react";
import * as Yup from "yup";
import axios from "../config/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import "./AddReceptionist.css";

function AddReceptionist() {
    const navigate = useNavigate();
    useEffect(() => {
      if (!sessionStorage.getItem("userName")) {
        navigate("/");
      } else if (sessionStorage.getItem("userRole") === "DOCTOR") {
        navigate("/doctor");
      } else if (sessionStorage.getItem("userRole") === "PATIENT") {
        navigate("/");
      } else if (sessionStorage.getItem("userRole") === "RECEPTIONIST") {
        navigate("/receiptionist");
      }
    }, [navigate]);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^\d{10}$/, "Phone number must be 10 digits")
        .required("Phone number is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      const userData = {
        name: values.name,
        email: values.email,
        phone: values.phone,
        password: values.password,
      };

      const config = {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("jwtToken")}`,
          "Content-Type": "application/json",
        },
      };
      
      axios
        .post("/admin/addReceptionist", userData, config)
        .then((response) => {
          toast.success("Registration successful!");
          resetForm();
        })
        .catch((error) => {
          toast.error("Error registering user. Please try again.");
        });
      
    },
  });

  // Handle phone input - only allow numbers
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    formik.setFieldValue('phone', value);
  };

  return (
    <div className="add-receptionist-container">
      <div className="form-wrapper">
        <h3 className="form-title">Add Receptionist</h3>
        <form onSubmit={formik.handleSubmit} className="receptionist-form">
          {/* Name Input */}
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              {...formik.getFieldProps("name")}
              placeholder="Enter full name"
              className={formik.touched.name && formik.errors.name ? "error" : ""}
            />
            {formik.touched.name && formik.errors.name && (
              <div className="error-message">{formik.errors.name}</div>
            )}
          </div>

          {/* Email Input */}
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...formik.getFieldProps("email")}
              placeholder="Enter email"
              className={formik.touched.email && formik.errors.email ? "error" : ""}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="error-message">{formik.errors.email}</div>
            )}
          </div>

          {/* Phone Input */}
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={formik.values.phone}
              onChange={handlePhoneChange}
              onBlur={formik.handleBlur}
              placeholder="Enter 10-digit phone number"
              maxLength="10"
              className={formik.touched.phone && formik.errors.phone ? "error" : ""}
            />
            {formik.touched.phone && formik.errors.phone && (
              <div className="error-message">{formik.errors.phone}</div>
            )}
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...formik.getFieldProps("password")}
              placeholder="Enter password"
              className={formik.touched.password && formik.errors.password ? "error" : ""}
            />
            {formik.touched.password && formik.errors.password && (
              <div className="error-message">{formik.errors.password}</div>
            )}
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={!formik.isValid || !formik.dirty}
          >
            Add Receptionist
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddReceptionist;
