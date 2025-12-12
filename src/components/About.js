import React from 'react';

export default function About(){
  return (
    <section id='about' className='container' style={{paddingTop:40,paddingBottom:40}}>
      <h2 className='section-title'>ABOUT ON TIME FS</h2>
      <p style={{textAlign:'center',color:'#6b7280',maxWidth:800,margin:'0 auto 24px'}}>We are a leading HR consulting firm in Bengaluru, dedicated to connecting talented professionals with exceptional career opportunities and helping organizations build high-performing teams.</p>
      <div className='about-row' style={{display:'flex',alignItems:'center',gap:40,flexWrap:'wrap'}}>
        <img src='https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' alt='team collaboration' style={{width:'100%',maxWidth:500,borderRadius:8,flex:1}}/>
        <div style={{flex:1,minWidth:300}}>
          <h3>OUR MISSION</h3>
          <p style={{color:'#6b7280'}}>Helping skilled candidates find the right work environment where they can thrive and grow.</p>
          <h3>OUR VISION</h3>
          <p style={{color:'#6b7280'}}>To be the most trusted HR consulting partner in Bengaluru, known for commitment to both candidates and employers.</p>
        </div>
      </div>
    </section>
  );
}
