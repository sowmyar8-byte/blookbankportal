import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles.css';

const Header = ({ title }) => {
  return (
    <header>
      <h1>{title}</h1>
      <nav>
        <ul>
          <li><NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink></li>
          <li><NavLink to="/donor-registration" className={({ isActive }) => (isActive ? 'active' : '')}>Register as Donor</NavLink></li>
          <li><NavLink to="/appointment" className={({ isActive }) => (isActive ? 'active' : '')}>Schedule Appointment</NavLink></li>
          <li><NavLink to="/blood-request" className={({ isActive }) => (isActive ? 'active' : '')}>Request Blood</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>Contact Us</NavLink></li>
          <li><NavLink to="/Login" className={({ isActive }) => (isActive ? 'active' : '')}>Login</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;