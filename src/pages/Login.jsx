import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  
  // State to track what the user types
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Handle form submission
  const handleLogin = (e) => {
    e.preventDefault();
    // For now, we will just navigate to an account page upon clicking login.
    // We can add the Axios API call or Context logic here later.
    navigate('/dashboard'); 
  };

  return (
    <div className="login-container">
      <h1 className="login-title">Signin to your<br />PopX account</h1>
      <p className="login-subtitle">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      <form onSubmit={handleLogin} className="login-form">
        
        {/* Email Input */}
        <div className="input-group">
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password Input */}
        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Login Button - It stays gray until both fields have text */}
        <button 
          type="submit" 
          className={`btn-login ${email && password ? 'active' : ''}`}
          disabled={!email || !password}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;