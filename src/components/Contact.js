import React, { useState } from 'react';

export default function Contact(){
  const [formData, setFormData] = useState({
    jobType: '',
    name: '',
    email: '',
    inquiry: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Job Inquiry: ${formData.jobType}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\nJob Type: ${formData.jobType}\nInquiry: ${formData.inquiry}`;
    window.location.href = `mailto:hr@ontimefs.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id='contact' className='container' style={{paddingTop:40,paddingBottom:40}}>
      <h2 className='section-title'>CONTACT US</h2>
      <p style={{textAlign:'center',color:'#6b7280',maxWidth:800,margin:'0 auto 24px'}}>Get in touch with us for career opportunities and HR consulting services in Bengaluru.</p>
      <div style={{marginBottom:40}}>
        <h3 style={{textAlign:'center'}}>Enquiry Form</h3>
        <div style={{maxWidth: '50%', margin: '0 auto'}}>
          <form onSubmit={handleSubmit} style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:15, justifyItems:'center'}}>
            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={{padding:10, border:'1px solid #ddd', borderRadius:5, textAlign:'center', width:'100%'}} />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={{padding:10, border:'1px solid #ddd', borderRadius:5, textAlign:'center', width:'100%'}} />
            <select name="jobType" value={formData.jobType} onChange={handleChange} required style={{padding:10, border:'1px solid #ddd', borderRadius:5, textAlign:'center', width:'100%'}}>
              <option value="">Select Job Type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
            <div></div>
            <textarea name="inquiry" placeholder="Inquiry" value={formData.inquiry} onChange={handleChange} required style={{padding:10, border:'1px solid #ddd', borderRadius:5, minHeight:100, gridColumn:'1 / -1', justifySelf:'center', width:'100%'}}></textarea>
            <div style={{gridColumn:'1 / -1', textAlign:'center'}}>
              <button type="submit" style={{padding:12, backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:5, cursor:'pointer', fontSize:'1rem', display:'inline-block'}}>Submit Enquiry</button>
            </div>
          </form>
        </div>
      </div>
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
    </section>
  );
}
