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
          <h4>Subscribe to our Newsletter</h4>
          <form style={{display:'flex', flexDirection:'column', gap:10}}>
            <input type="email" placeholder="Enter your email" style={{padding:10, border:'1px solid #ddd', borderRadius:5}} required />
            <button type="submit" style={{padding:'10px 20px', backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:5, cursor:'pointer'}}>Subscribe</button>
          </form>
        </div>

      </div>
      <div style={{textAlign:'center',marginTop:24,color:'#9ca3af'}}>
        © {new Date().getFullYear()} On Time FS. All rights reserved.
      </div>
    </footer>
  );
}
