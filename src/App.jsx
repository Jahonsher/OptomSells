import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Admin from './pages/Admin'
import User from './pages/User'

const App = () => {
  return (
    <BrowserRouter>
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/admin' element={<Admin />} />
          <Route path='/user' element={<User />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App