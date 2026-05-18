import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "../config/api";
import { toast, ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css";
import "./AddPatient.css";
import Receiptionist from "./Receiptionist";

function AddPatient() {
  const navigate = useNavigate();

          useEffect(() => {
            if (!sessionStorage.getItem("userName")) {
              navigate("/");
            } else if (sessionStorage.getItem("userRole") === "DOCTOR") {
              navigate("/doctor");
            } else if (sessionStorage.getItem("userRole") === "PATIENT") {
              navigate("/");
            } else if (sessionStorage.getItem("userRole") === "ADMIN") {
              navigate("/admin");
            }
            else if (sessionStorage.getItem("userRole") === "RECEPTIONIST") {
              navigate("/receiptionist");
            }
          }, [navigate]);

  const formik = useFormik({
    initialValues: {
      name: "",
      age: "",
      gender: "",
      weight: "",
      email: "",
      phone: "",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      age: Yup.number().required("Age is required").positive("Age must be positive").integer("Age must be an integer"),
      gender: Yup.string().required("Gender is required"),
      weight: Yup.number().required("Weight is required").positive("Weight must be positive"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^\d{10}$/, "Phone number must be 10 digits")
        .required("Phone number is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      const userData = {
        name: values.name,
        age: values.age,
        gender: values.gender,
        weight: values.weight,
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
        .post("/receptionist/registerPatient", userData, config) // Passing config
        .then(() => {
          toast.success("Patient added successfully!");
          resetForm();
          navigate("/receiptionist/viewPatients"); // Redirect after success
        })
        .catch(() => {
          toast.error("Error adding patient. Please try again.");
        });
      
    },
  });

  // Handle phone input - only allow numbers
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    formik.setFieldValue('phone', value);
  };

  return (
    <Receiptionist>
      <ToastContainer />
      <div className="add-patient-container">
        <h2>Add Patient</h2>
        <form onSubmit={formik.handleSubmit} className="patient-form">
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

          {/* Age Input */}
          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              {...formik.getFieldProps("age")}
              placeholder="Enter age"
              className={formik.touched.age && formik.errors.age ? "error" : ""}
            />
            {formik.touched.age && formik.errors.age && (
              <div className="error-message">{formik.errors.age}</div>
            )}
          </div>

          {/* Gender Input */}
          <div className="form-group">
            <label>Gender</label>
            <select
              {...formik.getFieldProps("gender")}
              className={formik.touched.gender && formik.errors.gender ? "error" : ""}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {formik.touched.gender && formik.errors.gender && (
              <div className="error-message">{formik.errors.gender}</div>
            )}
          </div>

          {/* Weight Input */}
          <div className="form-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              {...formik.getFieldProps("weight")}
              placeholder="Enter weight"
              className={formik.touched.weight && formik.errors.weight ? "error" : ""}
            />
            {formik.touched.weight && formik.errors.weight && (
              <div className="error-message">{formik.errors.weight}</div>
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
            Add Patient
          </button>
        </form>
      </div>
    </Receiptionist>
  );
}

export default AddPatient;
