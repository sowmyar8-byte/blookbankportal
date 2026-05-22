import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import '../styles.css';

const Login = () => {
  const [formData, setFormData] = useState({
    usernameOrEmail: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { usernameOrEmail, password } = formData;

    if (!usernameOrEmail || !password) {
      alert('Please fill in both email and password.');
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: usernameOrEmail, password }),
      });

      const result = await response.text();

      if (result === 'loginSuccess') {
        alert('Login successful! Redirecting to homepage.');
        navigate('/'); // ✅ Redirect to HomePage after successful login
      } else {
        alert('Invalid credentials. Please register first.');
        navigate('/donor-registration'); // Redirect if login fails
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Server error. Please try again later.');
    }

    setFormData({ usernameOrEmail: '', password: '' });
  };

  return (
    <div>
      <Header title="User Login" />
      <main>
        <div className="centered-page">
          <div className="centered-form">
            <h2>Login to Your Account</h2>
            <form onSubmit={handleSubmit}>
              <label htmlFor="usernameOrEmail">Email:</label> {/* Changed label for clarity */}
              <input
                type="email"
                id="usernameOrEmail"
                name="usernameOrEmail"
                value={formData.usernameOrEmail}
                onChange={handleChange}
                required
                title="Enter your email"
              />

              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                title="Enter your password"
              />

              <button type="submit">Login</button>
            </form>
            <p style={{ marginTop: '15px' }}>
              New user? <a href="/donor-registration" style={{ color: '#00796b' }}>Register here</a>.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
