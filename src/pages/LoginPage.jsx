import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("isLoggedIn", "true");
    navigate("/exam");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">Adaptive Exam Engine</h1>

        <p className="subtitle">
          Welcome! Enter your name to start
        </p>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />

        <button onClick={handleLogin} className="button">
          Start Exam
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
