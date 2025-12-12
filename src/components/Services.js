import React from 'react';

const items = [
  {title:'Talent Acquisition', desc:'Comprehensive recruitment solutions to find the perfect candidates.', img:'https://images.unsplash.com/photo-1553484771-371a605b060b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'},
  {title:'Hiring & Screening Support', desc:'Thorough screening to ensure candidates meet requirements.', img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'},
  {title:'Job Placement Assistance', desc:'Connecting skilled professionals with aligned opportunities.', img:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'}
];

export default function Services(){
  return (
    <section id='services' className='container' style={{paddingTop:40}}>
      <h2 className='section-title'>OUR SERVICES</h2>
      <p style={{textAlign:'center',color:'#6b7280',marginBottom:24}}>Comprehensive HR solutions tailored to your needs</p>
      <div className='grid' style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:20}}>
        {items.map(i=>(
          <div className='card' key={i.title} style={{textAlign:'center'}}>
            <img src={i.img} alt={i.title} style={{width:'100%',height:200,objectFit:'cover',borderRadius:8,marginBottom:16}}/>
            <h3 style={{marginTop:0}}>{i.title}</h3>
            <p style={{color:'#6b7280'}}>{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
