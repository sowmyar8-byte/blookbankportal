import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import '../styles.css';

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    location: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = (e) => {
    e.preventDefault();
    const { name, date, time } = formData;

    const trimmedName = name.trim();
    if (!trimmedName || !/^[A-Za-z\s]+$/.test(trimmedName)) {
      alert('Please enter a valid name (letters and spaces only).');
      return;
    }

    if (!date || !time) {
      alert('Please select both a date and time.');
      return;
    }

    try {
      const appointmentDate = new Date(`${date}T${time}:00`);
      if (isNaN(appointmentDate.getTime())) {
        alert('Please enter a valid date and time.');
        return;
      }

      const currentDate = new Date();
      if (appointmentDate <= currentDate) {
        alert('Please select a future date and time for your appointment.');
        return;
      }

      navigate('/done');
    } catch (error) {
      console.error('Error parsing date:', error);
      alert('An error occurred while processing your request.');
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div>
      <Header title="Schedule Your Donation Appointment" />
      <main>
        <div className="centered-page">
          <div className="centered-form">
            <form id="appointment-form" onSubmit={validateForm}>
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

              <label htmlFor="date">Preferred Date:</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={today}
                required
                title="Please select a valid date"
              />

              <label htmlFor="time">Preferred Time:</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                title="Please select a valid time"
              />

              <label htmlFor="location">Location:</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                placeholder="Enter your location"
                title="Please enter your location"
              />

              <button type="submit">Schedule Appointment</button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Appointment;
