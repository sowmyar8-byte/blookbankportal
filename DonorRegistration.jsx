import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import '../styles.css';

const DonorRegistration = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bloodType: '',
    password: '',
    confirmPassword: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = async (e) => {
    e.preventDefault();
    const { name, phone, password, confirmPassword } = formData;

    if (!/^[A-Za-z\s]+$/.test(name)) {
      alert('Please enter a valid name (letters and spaces only).');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (!isStrongPassword(password)) {
      alert('Password must be strong with at least one uppercase, one lowercase, one number, and one special character.');
      return;
    }

    try {
      // ✅ Only send required fields
      const { confirmPassword, ...donorData } = formData;

      const response = await fetch("http://localhost:8000/register-donor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(donorData),
      });

      const data = await response.text();
      alert(data);

      if (data === "Donor registered successfully!") {
        navigate('/login');
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Please try again later.");
    }
  };

  const isStrongPassword = (password) => {
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return pattern.test(password);
  };

  return (
    <div>
      <Header title="Register as a Donor" />
      <main>
        <div className="centered-page">
          <div className="centered-form">
            <form id="registration-form" onSubmit={validateForm}>
              <label htmlFor="name">Full Name:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                pattern="[A-Za-z\s]+"
                title="Please enter a valid name (letters and spaces only)"
              />

              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="phone">Phone Number:</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                pattern="\d{10}"
                title="Please enter a valid 10-digit phone number"
              />

              <label htmlFor="blood-type">Blood Type:</label>
              <select
                id="blood-type"
                name="bloodType"
                value={formData.bloodType}
                onChange={handleChange}
                required
              >
                <option value="">Select your blood type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>

              <label htmlFor="password">Password:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="8"
              />

              <label htmlFor="confirm-password">Confirm Password:</label>
              <input
                type="password"
                id="confirm-password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength="8"
              />

              <button type="submit">Register</button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DonorRegistration;
