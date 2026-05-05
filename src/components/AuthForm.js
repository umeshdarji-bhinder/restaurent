import React, { useState } from 'react';
import './AuthForm.css'; // Optional: style file

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password || (!isLogin && !confirmPassword)) {
      alert('Please fill all fields');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (isLogin) {
      alert(`Logging in with ${email}`);
    } else {
      alert(`Signing up with ${email}`);
    }
  };

  return (
    <div className="wrapper">
      <div className="title-text">
        <div className="title">{isLogin ? 'Login Form' : 'Signup Form'}</div>
      </div>
      <div className="form-container">
        <div className="slide-controls">
          <button
            className={`slide login ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`slide signup ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        <div className="form-inner">
          <form onSubmit={handleSubmit}>
            <div className="field">
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {!isLogin && (
              <div className="field">
                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}
            {isLogin && (
              <div className="pass-link"><a href="#">Forgot password?</a></div>
            )}
            <div className="field btn">
              <input type="submit" value={isLogin ? 'Login' : 'Signup'} />
            </div>
            <div className="signup-link">
              {isLogin ? 'Not a member? ' : 'Already a member? '}
              <a href="#" onClick={(e) => {
                e.preventDefault();
                setIsLogin(!isLogin);
              }}>
                {isLogin ? 'Signup now' : 'Login here'}
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;

