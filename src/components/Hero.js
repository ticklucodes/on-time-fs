import React, { useState } from 'react';
import logo from '../assets/logo.png';
import './Nav.css';

export default function Hero(){
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const toggleEnquiry = () => {
    setIsEnquiryOpen(!isEnquiryOpen);
  };

  return (
    <>
      <header className='hero'>
        <div className='container'>
          <div className='header' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0'}}>
            <img src={logo} alt='On Time FS Logo' style={{height:'auto', maxHeight:160, width:'auto', maxWidth:300}}/>
            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <a href='#home' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'} onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href='#about' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'} onClick={() => setIsMenuOpen(false)}>About</a>
              <a href='#services' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'} onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href='#reviews' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'} onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href='#jobs' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'} onClick={() => setIsMenuOpen(false)}>Find a Job</a>
              <a href='#blog' style={{textDecoration:'none', color:'#374151', fontWeight:'500', transition:'color 0.3s', padding:'8px 16px'}} onMouseOver={(e)=>e.target.style.color='#0b84e6'} onMouseOut={(e)=>e.target.style.color='#374151'} onClick={() => setIsMenuOpen(false)}>Blog</a>
            </nav>
            <button className='hamburger' onClick={toggleMenu}>
              <span className='bar'></span>
              <span className='bar'></span>
              <span className='bar'></span>
            </button>
          </div>

          <div className='hero-content' style={{display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginTop:40, flexWrap:'wrap'}}>
            <div style={{flex:1, minWidth:300}}>
              <h1 className='title'>Empowering Careers. Connecting Talent. Building Futures.</h1>
              <p className='subtitle'>Leading HR consulting firm in Bengaluru — talent acquisition, job placement and corporate HR solutions.</p>
              <div className='cta-group'>
                <button className='btn' style={{fontSize:'0.9rem', padding:'8px 16px'}} onClick={() => document.getElementById('jobs').scrollIntoView({ behavior: 'smooth' })}>Find a Job</button>
                <button className='btn' style={{fontSize:'0.9rem', padding:'8px 16px'}} onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Contact Us</button>
              </div>
            </div>
            <div style={{flex:1, minWidth:300, textAlign:'center', marginTop:80, marginBottom:60}} className='hero-image'>
              <img src='https://images.pexels.com/photos/3184430/pexels-photo-3184430.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' alt='HR Consulting' style={{maxWidth:'100%', height:'auto', borderRadius:10, display:'block', margin:'0 auto'}}/>
            </div>
          </div>
        </div>
      </header>
      {isMenuOpen && (
        <div className={`overlay ${isMenuOpen ? 'open' : ''}`}>
          <div className='overlay-content'>
            <nav className='overlay-nav'>
              <a href='#home' onClick={() => setIsMenuOpen(false)} style={{color: '#0b84e6'}}>Home</a>
              <a href='#about' onClick={() => setIsMenuOpen(false)}>About</a>
              <a href='#services' onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href='#reviews' onClick={() => setIsMenuOpen(false)}>Reviews</a>
              <a href='#careers' onClick={() => setIsMenuOpen(false)}>Careers</a>
              <a href='#jobs' onClick={() => setIsMenuOpen(false)}>Find a Job</a>
              <a href='#blog' onClick={() => setIsMenuOpen(false)}>Blog</a>
            </nav>
          </div>
        </div>
      )}
      {isEnquiryOpen && (
        <div className='enquiry-modal' style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', backgroundColor:'rgba(0,0,0,0.5)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:1001}}>
          <div className='enquiry-content' style={{backgroundColor:'#fff', padding:'20px', borderRadius:'8px', maxWidth:'500px', width:'90%', textAlign:'center'}}>
            <h2>Enquiry Form</h2>
            <form onSubmit={(e) => { e.preventDefault(); window.location.href = 'mailto:hr@ontimefs.in?subject=Job Enquiry&body=' + encodeURIComponent('Job Type: ' + e.target.jobType.value + '\nName: ' + e.target.name.value + '\nEmail: ' + e.target.email.value + '\nInquiry: ' + e.target.inquiry.value); setIsEnquiryOpen(false); }} style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
              <div style={{marginBottom:'10px', width:'300px'}}>
                <select name='jobType' required style={{width:'100%', padding:'8px', border:'1px solid #ccc', borderRadius:'4px'}}>
                  <option value=''>Select Job Type</option>
                  <option value='Full-time'>Full-time</option>
                  <option value='Part-time'>Part-time</option>
                  <option value='Contract'>Contract</option>
                </select>
              </div>
              <div style={{marginBottom:'10px', width:'300px'}}>
                <input type='text' name='name' placeholder='Name' required style={{width:'100%', padding:'8px', border:'1px solid #ccc', borderRadius:'4px'}}/>
              </div>
              <div style={{marginBottom:'10px', width:'300px'}}>
                <input type='email' name='email' placeholder='Email' required style={{width:'100%', padding:'8px', border:'1px solid #ccc', borderRadius:'4px'}}/>
              </div>
              <div style={{marginBottom:'10px', width:'300px'}}>
                <textarea name='inquiry' placeholder='Inquiry' required style={{width:'100%', padding:'8px', border:'1px solid #ccc', borderRadius:'4px', height:'80px'}}></textarea>
              </div>
              <button type='submit' style={{padding:'6px 12px', backgroundColor:'#0b84e6', color:'#fff', border:'none', borderRadius:'4px', cursor:'pointer', width:'25%'}}>Submit Enquiry</button>
            </form>
            <button onClick={toggleEnquiry} style={{marginTop:'10px', padding:'6px 12px', backgroundColor:'#ccc', color:'#000', border:'none', borderRadius:'4px', cursor:'pointer'}}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
