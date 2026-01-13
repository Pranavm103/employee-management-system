import React, { useState } from 'react';
import { User } from 'lucide-react';

function Login({ onLogin }) {
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const result = onLogin(loginForm.username, loginForm.password);
    if (result.success) {
      setError('');
      setLoginForm({ username: '', password: '' });
    } else {
      setError(result.error);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-icon">
          <User size={48} />
        </div>
        <h1 className="login-title">Employee Management System</h1>
        
        <div className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={loginForm.username}
              onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              onKeyPress={handleKeyPress}
              placeholder="Enter username"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              onKeyPress={handleKeyPress}
              placeholder="Enter password"
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button onClick={handleSubmit} className="btn-primary">
            Login
          </button>
        </div>

        <div className="demo-credentials">
          <p className="demo-title">Demo Credentials:</p>
          <p className="demo-text">Admin: admin / admin123</p>
          <p className="demo-text">Employee: john / john123</p>
          <p className="demo-text">Employee: jane / jane123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;