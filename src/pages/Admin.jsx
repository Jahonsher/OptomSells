import React from 'react'
import { Link } from 'react-router-dom'

const Admin = () => {
  return (
    <div>
      <h2>Admin Panel</h2>
      <p>Welcome Admin! You can manage products here.</p>
      <div style={{ marginTop: '20px' }}>
        <Link to='/' style={{ marginRight: '10px', textDecoration: 'none', color: 'blue' }}>Home</Link>
      </div>
    </div>
  )
}

export default Admin
