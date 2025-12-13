import React, { useState } from 'react';

const items = [
  {title:'Talent Acquisition', desc:'Comprehensive recruitment solutions to find the perfect candidates.', img:'https://images.unsplash.com/photo-1553484771-371a605b060b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'},
  {title:'Hiring & Screening Support', desc:'Thorough screening to ensure candidates meet requirements.', img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'},
  {title:'Job Placement Assistance', desc:'Connecting skilled professionals with aligned opportunities.', img:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'}
];

export default function Services(){
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  return (
    <section id='services' className='container' style={{paddingTop:40}}>
      <h2 className='section-title'>OUR SERVICES</h2>
      <p style={{textAlign:'center',color:'#6b7280',marginBottom:24}}>Comprehensive HR solutions tailored to your needs</p>
      <div style={{position:'relative', maxWidth:500, margin:'0 auto'}}>
        <div className='card' style={{textAlign:'center', transition: 'opacity 0.5s ease-in-out', padding: '20px'}}>
          <img src={items[currentIndex].img} alt={items[currentIndex].title} style={{width:'100%',height:300,objectFit:'cover',borderRadius:8,marginBottom:16}}/>
          <h3 style={{marginTop:0}}>{items[currentIndex].title}</h3>
          <p style={{color:'#6b7280'}}>{items[currentIndex].desc}</p>
        </div>
        <button onClick={prevSlide} style={{position:'absolute', top:'50%', left:-50, transform:'translateY(-50%)', backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:'50%', width:40, height:40, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px'}}>‹</button>
        <button onClick={nextSlide} style={{position:'absolute', top:'50%', right:-50, transform:'translateY(-50%)', backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:'50%', width:40, height:40, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px'}}>›</button>
        <div style={{textAlign:'center', marginTop:20}}>
          {items.map((_, idx) => (
            <span key={idx} style={{display:'inline-block', width:10, height:10, borderRadius:'50%', backgroundColor:idx === currentIndex ? '#007bff' : '#ddd', margin:'0 5px', cursor:'pointer'}} onClick={() => setCurrentIndex(idx)}></span>
          ))}
        </div>
      </div>
    </section>
  );
}
