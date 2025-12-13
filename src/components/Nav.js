import React from 'react';
import logo from '../assets/logo.png';

function Nav() {
  return (
    <nav style={{ backgroundColor: '#fff', padding: '10px 0', borderBottom: '1px solid #ddd' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={logo} alt='On Time FS Logo' style={{height:'40px', width:'auto'}}/>
          <span style={{ color: '#374151', fontWeight: 'bold', fontSize: '1.5rem' }}>On Time FS</span>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#home" style={{ textDecoration: 'none', color: '#374151', fontWeight: '500' }}>Home</a>
          <a href="#about" style={{ textDecoration: 'none', color: '#374151', fontWeight: '500' }}>About</a>
          <a href="#services" style={{ textDecoration: 'none', color: '#374151', fontWeight: '500' }}>Services</a>
          <a href="#reviews" style={{ textDecoration: 'none', color: '#374151', fontWeight: '500' }}>Reviews</a>
          <a href="#jobs" style={{ textDecoration: 'none', color: '#374151', fontWeight: '500' }}>Find a Job</a>
          <a href="#contact" style={{ textDecoration: 'none', color: '#374151', fontWeight: '500' }}>Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
