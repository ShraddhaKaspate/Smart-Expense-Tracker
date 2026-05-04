import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API = "http://localhost:5000/api/auth";

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await fetch(API + "/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      alert("Registered successfully! Please login.");
      navigate('/login');
    } catch (err) {
      alert("Registration failed.");
    }
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "50px" }}>
      <div className="card" style={{ width: "300px", margin: "auto" }}>
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input 
            type="text" 
            placeholder="Name" 
            style={{ width: "90%" }}
            value={name} 
            onChange={e => setName(e.target.value)} 
          />
          <input 
            type="email" 
            placeholder="Email" 
            style={{ width: "90%" }}
            value={email} 
            onChange={e => setEmail(e.target.value)} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            style={{ width: "90%" }}
            value={password} 
            onChange={e => setPassword(e.target.value)} 
          />
          <button type="submit" style={{ width: "100%", marginTop: "10px" }}>Register</button>
        </form>
        <p style={{ marginTop: "15px" }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
