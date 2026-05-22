import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import '../styles.css';

const HomePage = () => {
  return (
    <div>
      <Header title="Welcome to the Blood Bank Portal" />
      <section className="hero">
        <h2>Save Lives, Donate Blood</h2>
        <p>Your donation can make a difference. Join us in our mission to save lives.</p>
        <Link to="/donor-registration" className="cta-button">Become a Donor</Link>
      </section>
      <main>
        <section className="info-cards">
          <div className="card">
            <h3>Why Donate Blood?</h3>
            <p>Blood donation is a vital part of healthcare. It helps save lives and supports patients in need.</p>
          </div>
          <div className="card">
            <h3>How to Register</h3>
            <p>Register as a donor easily through our online portal. It only takes a few minutes!</p>
          </div>
          <div className="card">
            <h3>Impact of Your Donation</h3>
            <p>Your blood can help multiple patients. One donation can save up to three lives!</p>
          </div>
        </section>
        <section className="testimonials">
          <h2>What Donors Say</h2>
          <blockquote>
            "Donating blood was a rewarding experience. I felt proud to help those in need."
            <cite>- John Doe</cite>
          </blockquote>
          <blockquote>
            "I never knew how much my donation could impact lives until I saw the results."
            <cite>- Jane Smith</cite>
          </blockquote>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
