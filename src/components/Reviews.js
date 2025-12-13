import React, { useState } from 'react';





const initialReviews = [
  { name: "Mohan Medappa Avaremadanda",
    text: "On Time FS is really an amazing platform/ Organization Where they Ensure the candidates with skills and talent end up in Good work environment with amazing support in Hiring and placement I sincerely thank Geetha for helping me out in Hiring and Joining process" },


  { name: "Praphul UK",

    text: "On Time FS truly stands out as an exceptional organization that helps candidates with the right skills and talent to secure great opportunities, offering remarkable support throughout the hiring and placement process." },


  { name: "Yathish Kumar CS", text: "It was a very good experience and everything went smooth … I am very happy with the coordination and support… thank youIt was a very good experience and everything went smooth … I am very happy with the coordination and support… thank you" },

  { name: "Vivekappu Appu", text: "Good, thanks for the opportunities.." }



];



export default function Reviews(){
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ name: '', text: '' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const reviewToAdd = {
      name: 'Anonymous',
      text: 'Thank you!'
    };
    setReviews([...reviews, reviewToAdd]);
    setNewReview({ name: '', text: '' });
  };



  return (
    <section id='reviews' className='container reviews' style={{paddingTop:40}}>
      <h2 className='section-title'>What People Say</h2>
      <div style={{textAlign:'center', marginBottom:20}}>
        <a href="https://www.google.com/maps/place/On+Time+FS/@13.0214804,77.7129837,17z/data=!4m18!1m9!3m8!1s0x3bae11eba74700f3:0xb4562b4cd01b3f58!2sOn+Time+FS!8m2!3d13.0214804!4d77.7129837!9m1!1b1!16s%2Fg%2F11why5b6vt!3m7!1s0x3bae11eba74700f3:0xb4562b4cd01b3f58!8m2!3d13.0214804!4d77.7129837!9m1!1b1!16s%2Fg%2F11why5b6vt!5m1!1e1?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" style={{textDecoration:'none'}}>
          <div style={{display:'inline-flex', alignItems:'center', backgroundColor:'#f8f9fa', padding:'10px 20px', borderRadius:25, boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
            <span style={{fontSize:'1.5rem', color:'#1976D2', marginRight:5}}>Trusted</span>
            <span style={{fontSize:'1.2rem', fontWeight:'bold', color:'#333'}}> </span>
            <span style={{fontSize:'1rem', color:'#6b7280', marginLeft:5}}>with ⭐ 5.0 reviews</span>
          </div>
        </a>
      </div>
      <div style={{position:'relative', maxWidth:500, margin:'0 auto', marginBottom:40}}>
        <div className='card' style={{position:'relative', padding: '20px'}}>
          <div style={{fontSize:'2rem', color:'#007bff', marginBottom:10}}>❝</div>
          <p>"{reviews[currentIndex].text}"</p>
          <div style={{marginTop:10, fontSize:'0.9rem', color:'#6b7280'}}>
            - {reviews[currentIndex].name}
          </div>
        </div>
        <button onClick={prevReview} style={{position:'absolute', top:'50%', left:-50, transform:'translateY(-50%)', backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:'50%', width:40, height:40, cursor:'pointer'}}>‹</button>
        <button onClick={nextReview} style={{position:'absolute', top:'50%', right:-50, transform:'translateY(-50%)', backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:'50%', width:40, height:40, cursor:'pointer'}}>›</button>
        <div style={{textAlign:'center', marginTop:20}}>
          {reviews.map((_, idx) => (
            <span key={idx} style={{display:'inline-block', width:10, height:10, borderRadius:'50%', backgroundColor:idx === currentIndex ? '#007bff' : '#ddd', margin:'0 5px', cursor:'pointer'}} onClick={() => setCurrentIndex(idx)}></span>
          ))}
        </div>
      </div>
      <div style={{maxWidth:600, margin:'0 auto'}}>
        <div style={{textAlign:'center', marginBottom:20}}>
          <div style={{display:'inline-flex', alignItems:'center', backgroundColor:'#f8f9fa', padding:'10px 20px', borderRadius:25, boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
            <span style={{fontSize:'1.5rem', color:'#ffc107', marginRight:5}}>⭐</span>
            <span style={{fontSize:'1.2rem', fontWeight:'bold', color:'#333'}}>Add Your Review</span>
          </div>
        </div>
        <div style={{textAlign:'center'}}>
          <a href="#contact" style={{padding:12, backgroundColor:'#007bff', color:'#fff', textDecoration:'none', borderRadius:5, display:'inline-block', fontSize:'1rem'}}>Submit Review</a>
        </div>
      </div>
    </section>
  );
}
