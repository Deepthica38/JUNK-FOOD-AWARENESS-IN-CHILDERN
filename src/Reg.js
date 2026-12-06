import React, { useState } from "react";
import "./Reg.css";

function Reg() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (json.success) alert(json.message);
      else alert("❌ " + (json.message || "Registration failed"));
    } catch (err) {
      console.error(err);
      alert("Error during registration");
    }
  };

  return (
    <div className="register-container">
      <h1>🍏 Junk Be Gone!</h1>
      <p>Learn and Play Healthy</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input type="text" name="username" value={formData.username} onChange={handleChange} required />
        <label htmlFor="email">Email</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
        <button type="submit">Let's Go! 🚀</button>
      </form>
      <p className="login-option">Already have an account? <a href="/login">Login</a></p>
    </div>
  );
}

export default Reg;
