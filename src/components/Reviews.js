import React, { useState } from 'react';





const initialReviews = [
  { name: "Mohan Medappa Avaremadanda", 
    text: "On Time FS is really an amazing platform/ Organization Where they Ensure the candidates with skills and talent end up in Good work environment with amazing support in Hiring and placement I sincerely thank Geetha for helping me out in Hiring and Joining process",  
    rating: 5 },


  { name: "Praphul UK", 

    text: "On Time FS truly stands out as an exceptional organization that helps candidates with the right skills and talent to secure great opportunities, offering remarkable support throughout the hiring and placement process."
    
    , rating: 5 },


  { name: "Yathish Kumar CS", text: "It was a very good experience and everything went smooth … I am very happy with the coordination and support… thank youIt was a very good experience and everything went smooth … I am very happy with the coordination and support… thank you", rating: 5 },

  { name: "Vivekappu Appu", text: "Good, thanks for the opportunities..", rating: 5 }



];



export default function Reviews(){
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState({ name: '', text: '', rating: 5 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.name.trim() && newReview.text.trim()) {
      setReviews([...reviews, newReview]);
      setNewReview({ name: '', text: '', rating: 5 });
    }
  };

  const averageRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : 0;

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
      </div>ssss
      <div className='grid' style={{gridTemplateColumns:'repeat(2,1fr)', marginBottom:40}}>
        {reviews.map((r,idx)=>(
          <div className='card' key={idx} style={{position:'relative'}}>
            <div style={{fontSize:'2rem', color:'#007bff', marginBottom:10}}>❝</div>
            <p>"{r.text}"</p>
            <div style={{marginTop:10, fontSize:'0.9rem', color:'#6b7280'}}>
              - {r.name} ({'⭐'.repeat(r.rating)})
            </div>
          </div>
        ))}
      </div>
      <div style={{maxWidth:600, margin:'0 auto'}}>
        <div style={{textAlign:'center', marginBottom:20}}>
          <div style={{display:'inline-flex', alignItems:'center', backgroundColor:'#f8f9fa', padding:'10px 20px', borderRadius:25, boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
            <span style={{fontSize:'1.5rem', color:'#ffc107', marginRight:5}}>⭐</span>
            <span style={{fontSize:'1.2rem', fontWeight:'bold', color:'#333'}}>Add Your Review</span>
          </div>
        </div>
        <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:15}}>
          <input
            type="text"
            placeholder="Your Name"
            value={newReview.name}
            onChange={(e) => setNewReview({...newReview, name: e.target.value})}
            style={{padding:10, border:'1px solid #ddd', borderRadius:5, fontSize:'1rem'}}
            required
          />
          <textarea
            placeholder="Your Review"
            value={newReview.text}
            onChange={(e) => setNewReview({...newReview, text: e.target.value})}
            style={{padding:10, border:'1px solid #ddd', borderRadius:5, fontSize:'1rem', minHeight:80}}
            required
          />
          <div style={{display:'flex', alignItems:'center', gap:10}}>
            <label>Rating:</label>
            <select
              value={newReview.rating}
              onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
              style={{padding:5, border:'1px solid #ddd', borderRadius:5}}
            >
              {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} ⭐</option>)}
            </select>
          </div>
          <button type="submit" style={{padding:12, backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:5, cursor:'pointer', fontSize:'1rem'}}>Submit Review</button>
        </form>
      </div>
    </section>
  );
}
