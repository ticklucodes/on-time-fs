import React from 'react';

export default function Footer(){
  return (
    <footer className='footer'>
      <div className='container' style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:20}}>
        <div style={{flex:1}}>
          <h4 style={{color:'#0b6ed8',marginBottom:12}}>ON TIME FS</h4>
          <p style={{color:'#6b7280'}}>Empowering Careers. Connecting Talent. Building Futures.</p>
          <div style={{display:'flex', gap:16, marginTop:16}}>
            <a href="https://facebook.com/ontimefs" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.simpleicons.org/facebook" alt="Facebook" style={{width:'24px', height:'24px'}} />
            </a>
            <a href="https://x.com/ontimefs" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.simpleicons.org/x" alt="X (Twitter)" style={{width:'24px', height:'24px'}} />
            </a>
            <a href="https://linkedin.com/company/ontimefs" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/linkedin.svg"  alt="LinkedIn" style={{width:'24px', height:'24px'}} />
            </a>
            <a href="https://instagram.com/ontimefs" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.simpleicons.org/instagram" alt="Instagram" style={{width:'24px', height:'24px'}} />
            </a>
          </div>
        </div>
        <div style={{flex:1}}>
          <h4>Quick Links</h4>
          <ul style={{listStyle:'none',padding:0,color:'#6b7280'}}>
            <li><a href='#home' style={{color:'#6b7280', textDecoration:'none'}}>Home</a></li>
            <li><a href='#about' style={{color:'#6b7280', textDecoration:'none'}}>About Us</a></li>
            <li><a href='#services' style={{color:'#6b7280', textDecoration:'none'}}>Our Services</a></li>
            <li><a href='#reviews' style={{color:'#6b7280', textDecoration:'none'}}>Reviews</a></li>
            <li><a href='#careers' style={{color:'#6b7280', textDecoration:'none'}}>Careers</a></li>
            <li><a href='#blog' style={{color:'#6b7280', textDecoration:'none'}}>Blog</a></li>
            <li><a href='#contact' style={{color:'#6b7280', textDecoration:'none'}}>Contact Us</a></li>
          </ul>
        </div>
        <div style={{flex:1}}>
          <h2 className='section-title'>CONTACT US</h2>
          <p style={{textAlign:'center',color:'#6b7280',maxWidth:800,margin:'0 auto 24px'}}>Get in touch with us for career opportunities and HR consulting services in Bengaluru.</p>
          <div className='about-row' style={{display:'flex',alignItems:'center',gap:40,flexWrap:'wrap'}}>
            <iframe src=
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2226990120425!2d77.71040341024093!3d13.021485613730418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae11eba74700f3%3A0xb4562b4cd01b3f58!2sOn%20Time%20FS!5e0!3m2!1sen!2sin!4v1765530024932!5m2!1sen!2sin" width="100%" height="200" style={{border:0, borderRadius:8}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            <div style={{flex:1,minWidth:300}}>
              <h3>📍 ADDRESS</h3>
              <p style={{color:'#6b7280'}}>6, 1st Cross Rd, Banashankari Layout, Bengaluru, Karnataka 560049</p>
              <h3>📧 EMAIL</h3>
              <p style={{color:'#6b7280'}}><a href='mailto:hr@ontimefs.in' style={{color:'#6b7280', textDecoration:'none'}}>hr@ontimefs.in</a></p>
              <h3>🕒 BUSINESS HOURS</h3>
              <p style={{color:'#6b7280'}}>Open: 9 AM — Closes: 6 PM</p>
            </div>
          </div>
        </div>
      </div>
      <div style={{textAlign:'center',marginTop:24,color:'#9ca3af'}}>© {new Date().getFullYear()} On Time FS. All rights reserved.</div>
    </footer>
  );
}
