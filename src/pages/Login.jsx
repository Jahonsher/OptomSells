

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = e => {
    e.preventDefault()
    if (email === 'admin@site.local' && password === 'admin') {
      navigate('/admin')
    } else {
      navigate('/user')
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder='Email' />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder='Password' type='password' />
        <button style={{ background: '#333', color: '#fff', padding: 10, border: 'none', borderRadius: 4 }}>Login</button>
      </form>
      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>Admin: admin@site.local / admin</p>
    </div>
  )
}

export default Login
