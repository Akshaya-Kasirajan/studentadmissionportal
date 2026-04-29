import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Registration() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    gender: "",
    skills: [],
    address: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let updatedSkills = [...formData.skills];

      if (checked) {
        updatedSkills.push(value);
      } else {
        updatedSkills = updatedSkills.filter(
          (item) => item !== value
        );
      }

      setFormData({
        ...formData,
        skills: updatedSkills
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success");
  };

  return (
    <div className="container">
      <div className="form-card">
        <h2>Student Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
          >
            <option value="">Select Course</option>
            <option value="CSE">Computer Science Engineering</option>
            <option value="IT">Information Technology</option>
            <option value="ECE">Electronics and Communication</option>
            <option value="EEE">Electrical and Electronics</option>
          </select>

          <div className="section">
            <label>Gender</label><br />

            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
              required
            /> Male

            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
              style={{ marginLeft: "20px" }}
            /> Female
          </div>

          <div className="section">
            <label>Skills</label><br />

            <input
              type="checkbox"
              value="Java"
              onChange={handleChange}
            /> Java

            <input
              type="checkbox"
              value="Python"
              onChange={handleChange}
              style={{ marginLeft: "20px" }}
            /> Python

            <input
              type="checkbox"
              value="React"
              onChange={handleChange}
              style={{ marginLeft: "20px" }}
            /> React
          </div>

          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <button className="primary-btn" type="submit">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}