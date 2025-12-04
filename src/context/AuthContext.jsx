import React, { createContext, useState, useEffect } from 'react'

const KEY = 'mm_user'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {
      setUser(null)
    }
  }, [])

  const login = (email, password) => {
    // very small mock: admin login if email=admin@site.local and password=admin
    if (email === 'admin@site.local' && password === 'admin') {
      const u = { email, role: 'admin' }
      localStorage.setItem(KEY, JSON.stringify(u))
      setUser(u)
      return u
    }

    // normal user
    const u = { email, role: 'user' }
    localStorage.setItem(KEY, JSON.stringify(u))
    setUser(u)
    return u
  }

  const register = (email, password) => {
    // for this scaffold we simply create a user with role 'user'
    const u = { email, role: 'user' }
    localStorage.setItem(KEY, JSON.stringify(u))
    setUser(u)
    return u
  }

  const logout = () => {
    localStorage.removeItem(KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
