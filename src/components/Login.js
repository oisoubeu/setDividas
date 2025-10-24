import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../App.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (isSignup) {
      const { error } = await signup(email, password);
      if (error) {
        setError(error);
        setLoading(false);
      } else {
        // For signup, we might need to confirm email or handle differently
        // For now, just redirect to login after successful signup
        setError('Check your email for confirmation. Redirecting to login...');
        setTimeout(() => {
          setIsSignup(false);
          setError('');
          setLoading(false);
        }, 3000);
      }
    } else {
      const { error } = await login(email, password);
      if (error) {
        setError(error);
        setLoading(false);
      } else {
        navigate('/home');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>{isSignup ? 'Sign Up' : 'Login'}</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Loading...' : (isSignup ? 'Sign Up' : 'Login')}
          </button>
        </form>
        
        <div className="auth-switch">
          <p>
            {isSignup 
              ? 'Already have an account? ' 
              : "Don't have an account? "}
            <button 
              type="button" 
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
              }}
              className="switch-button"
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;