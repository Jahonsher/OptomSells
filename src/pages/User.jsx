import React from 'react'
import { Link } from 'react-router-dom'

const User = () => {
  return (
    <div>
      <h2>User Panel</h2>
      <p>Welcome User! You can browse and buy products here.</p>
      <div style={{ marginTop: '20px' }}>
        <Link to='/' style={{ marginRight: '10px', textDecoration: 'none', color: 'blue' }}>Home</Link>
      </div>
    </div>
  )
}

export default User
