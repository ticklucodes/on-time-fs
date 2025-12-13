import React, { useState } from 'react';
import { usersData } from '../data';

export default function Signup({ onSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    const existingUser = usersData.find(u => u.email === email);
    if (existingUser) {
      setError('User already exists');
      return;
    }
    const newUser = { id: usersData.length + 1, email, password, role: 'user' };
    usersData.push(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    onSignup(newUser);
  };

  return (
    <div style={{maxWidth:400, margin:'50px auto', padding:20, border:'1px solid #ddd', borderRadius:8}}>
      <h2>Signup</h2>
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
        <div style={{marginBottom:10}}>
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={{width:'100%', padding:10, border:'1px solid #ccc', borderRadius:4}}
          />
        </div>
        {error && <p style={{color:'red'}}>{error}</p>}
        <button type="submit" style={{width:'100%', padding:10, backgroundColor:'#007bff', color:'#fff', border:'none', borderRadius:4, cursor:'pointer'}}>Signup</button>
      </form>
    </div>
  );
}
