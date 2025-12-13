import React from 'react';

const jobs = [
  {
    title: 'Software Engineer',
    type: 'Full-time',
    location: 'Bengaluru',
    description: 'Develop and maintain software applications. Experience with React and Node.js preferred.'
  },
  {
    title: 'HR Consultant',
    type: 'Part-time',
    location: 'Bengaluru',
    description: 'Provide HR consulting services, including recruitment and employee relations.'
  },
  {
    title: 'Data Analyst',
    type: 'Contract',
    location: 'Bengaluru',
    description: 'Analyze data to provide insights for business decisions. Proficiency in SQL and Python required.'
  },
  {
    title: 'Marketing Intern',
    type: 'Internship',
    location: 'Bengaluru',
    description: 'Assist in marketing campaigns and social media management. Creative and enthusiastic individuals welcome.'
  },
  {
    title: 'Project Manager',
    type: 'Full-time',
    location: 'Bengaluru',
    description: 'Oversee project execution, manage teams, and ensure timely delivery of projects.'
  },
  {
    title: 'UI/UX Designer',
    type: 'Contract',
    location: 'Bengaluru',
    description: 'Design intuitive user interfaces and experiences for web and mobile applications.'
  },
  {
    title: 'Sales Representative',
    type: 'Part-time',
    location: 'Bengaluru',
    description: 'Promote and sell products/services, build client relationships, and meet sales targets.'
  },
  {
    title: 'Content Writer',
    type: 'Internship',
    location: 'Bengaluru',
    description: 'Create engaging content for blogs, websites, and marketing materials.'
  },
  {
    title: 'DevOps Engineer',
    type: 'Full-time',
    location: 'Bengaluru',
    description: 'Manage infrastructure, automate deployments, and ensure system reliability.'
  }
];

export default function Jobs() {
  return (
    <section id='jobs' className='container' style={{paddingTop:40, paddingBottom:40}}>
      <h2 className='section-title'>Find a Job</h2>
      <p style={{textAlign:'center', color:'#6b7280', maxWidth:800, margin:'0 auto 24px'}}>Explore exciting career opportunities with On Time FS. Apply now and join our team in Bengaluru.</p>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:20}}>
        {jobs.map((job, index) => (
          <div key={index} className='card' style={{padding:20, border:'1px solid #ddd', borderRadius:8, boxShadow:'0 2px 10px rgba(0,0,0,0.1)'}}>
            <h3>{job.title}</h3>
            <p style={{color:'#007bff', fontWeight:'bold'}}>{job.type} - {job.location}</p>
            <p style={{color:'#6b7280'}}>{job.description}</p>
            <a href="#contact" style={{padding:10, backgroundColor:'#007bff', color:'#fff', textDecoration:'none', borderRadius:5, display:'inline-block', marginTop:10}}>Apply Now</a>
          </div>
        ))}
      </div>
    </section>
  );
}
