import React, { useState } from 'react';
import logo from '../assets/logo.png';

export default function Hero(){
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className='hero'>
      <div className='container'>
        <div className='header' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0'}}>
          <img src={logo} alt='On Time FS Logo' style={{height:'auto', maxHeight:160, width:'auto', maxWidth:300}}/>
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <a href='#home' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'}>Home</a>
            <a href='#about' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'}>About</a>
            <a href='#services' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'}>Services</a>
            <a href='#reviews' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'}>Reviews</a>
            <a href='#careers' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'}>Careers</a>
            <a href='#blog' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'}>Blog</a>
          </nav>
          <button className='hamburger' onClick={toggleMenu}>
            <span className='bar'></span>
            <span className='bar'></span>
            <span className='bar'></span>
          </button>
        </div>

        <div style={{display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginTop:40, flexWrap:'wrap'}}>
          <div style={{flex:1, minWidth:300}}>
            <h1 className='title'>Empowering Careers. Connecting Talent. Building Futures.</h1>
            <p className='subtitle'>Leading HR consulting firm in Bengaluru — talent acquisition, job placement and corporate HR solutions.</p>
            <div className='cta-group'>
              <button className='btn primary'>Find Talent</button>
              <button className='btn'>Find a Job</button>
              <button className='btn'>Contact Us</button>
            </div>
          </div>
          <div style={{flex:1, minWidth:300, textAlign:'center'}}>
            <img src='https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' alt='HR Consulting' style={{maxWidth:'100%', height:'auto', borderRadius:10}}/>
          </div>
        </div>
      </div>
    </header>
  );
}
