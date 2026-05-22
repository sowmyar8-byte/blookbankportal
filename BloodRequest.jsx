import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import '../styles.css'; // Correct path (styles.css is in src/, one level up)

const BloodRequest = () => {
  const [formData, setFormData] = useState({
    requesterName: '',
    hospitalName: '',
    bloodType: '',
    quantity: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/done');
  };

  return (
    <div>
      <Header title="Request Blood" />
      <main>
        <div className="centered-page">
          <div className="centered-form">
            <form onSubmit={handleSubmit}>
              <label htmlFor="requester-name">Requester Name:</label>
              <input
                type="text"
                id="requester-name"
                name="requesterName"
                value={formData.requesterName}
                onChange={handleChange}
                required
              />

              <label htmlFor="hospital-name">Hospital Name:</label>
              <input
                type="text"
                id="hospital-name"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleChange}
                required
              />

              <label htmlFor="blood-type">Required Blood Type:</label>
              <select
                id="blood-type"
                name="bloodType"
                value={formData.bloodType}
                onChange={handleChange}
                required
              >
                <option value="">Select blood type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>

              <label htmlFor="quantity">Quantity (in units):</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="1"
                required
              />

              <button type="submit">Submit Request</button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BloodRequest;