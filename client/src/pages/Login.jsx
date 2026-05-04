import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API = "http://localhost:5000/api/auth";

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API + "/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate('/');
      } else {
        alert("Login failed");
      }
    } catch (err) {
      alert("Error logging in");
    }
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "50px" }}>
      <div className="card" style={{ width: "300px", margin: "auto" }}>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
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
          <button type="submit" style={{ width: "100%", marginTop: "10px" }}>Login</button>
        </form>
        <p style={{ marginTop: "15px" }}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
