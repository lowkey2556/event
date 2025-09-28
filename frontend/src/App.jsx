import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [viewMode, setViewMode] = useState(false);
  const [registrations, setRegistrations] = useState([]);
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateName = (value) => {
    if (!value.trim()) return "Name is required";
    if (!/^[a-zA-Z\s]+$/.test(value)) return "Name must contain only letters";
    if (value.trim().length < 2) return "Name is too short";
    return "";
  };

  const validateEmail = (value) => {
    if (!value.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email format";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    setNameError(nameErr);
    setEmailError(emailErr);

    if (nameErr || emailErr) {
      setMessage("⚠️ Please fix the errors above.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Registration successful!");
        setName("");
        setEmail("");
        setNameError("");
        setEmailError("");
      } else {
        setMessage("❌ " + data.error);
      }
    } catch {
      setMessage("❌ Server error.");
    }
  };

  const fetchRegistrations = async () => {
    const res = await fetch("http://localhost:5000/registrations");
    const data = await res.json();
    setRegistrations(data);
  };

  return (
    <div className="container">
      <div className="top-bar">
        <h1>⚡ Event Registration</h1>
        {!viewMode && (
          <button
            className="view-btn"
            onClick={() => {
              setViewMode(true);
              fetchRegistrations();
            }}
          >
            View Registrations
          </button>
        )}
        {viewMode && (
          <button className="back-btn" onClick={() => setViewMode(false)}>
            ← Go Back
          </button>
        )}
      </div>

      {!viewMode ? (
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setNameError(validateName(e.target.value));
            }}
          />
          {nameError && <p className="error">{nameError}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError(validateEmail(e.target.value));
            }}
          />
          {emailError && <p className="error">{emailError}</p>}

          <button type="submit">Register</button>
          {message && <p className="msg">{message}</p>}
        </form>
      ) : (
        <div className="registrations">
          <h2>Registered Participants</h2>
          {registrations.length === 0 ? (
            <p>No registrations yet.</p>
          ) : (
            <ul>
              {registrations.map((r, i) => (
                <li key={i}>
                  <strong>{r.name}</strong> — {r.email}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
