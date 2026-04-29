import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container hero">
      <h1>Welcome to Student Admission Portal</h1>
      <p>
        Apply for admission quickly and securely using our online registration system.
      </p>
      <Link to="/register">
        <button className="primary-btn">Apply Now</button>
      </Link>
    </div>
  );
}