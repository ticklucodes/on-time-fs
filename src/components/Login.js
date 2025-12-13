import React, { useState } from 'react';
import { usersData } from '../data';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = usersData.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={{maxWidth:400, margin:'50px auto', padding:20, border:'1px solid #ddd', borderRadius:8}}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{marginBottom:10}}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{width:'100%', padding:10, border:'1px solid #ccc', borderRadius:4}}
          />
        </div>
        <div style={{marginBottom:10}}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{width:'100%', padding:10, border:'1px solid #ccc', borderRadius:4}}
          />
        </div>
        {error && <p style={{color:'red'}}>{error}</p>}
        <button type="submit" style={{width:'100%', padding:10, backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:4, cursor:'pointer'}}>Login</button>
      </form>
    </div>
  );
}
