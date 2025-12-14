import { createContext, useState, useEffect, useContext } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
        // Token is automatically added by axios interceptor
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password })
      const { token, username: userUsername, email, role, id } = response.data
      const userData = { id, username: userUsername, email, role }
      
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
      return { success: true }
    } catch (error) {
      console.error('Login error:', error)
      
      // Handle network errors
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        return { success: false, error: 'Connection timeout. Please check if the backend server is running on http://localhost:8080' }
      }
      
      if (!error.response) {
        return { success: false, error: 'Cannot connect to server. Please ensure the backend is running on http://localhost:8080' }
      }
      
      const errorMessage = error.response?.data?.error || error.response?.data || 'Login failed'
      return { success: false, error: typeof errorMessage === 'string' ? errorMessage : 'Invalid credentials' }
    }
  }

  const register = async (username, email, password) => {
    try {
      const response = await api.post('/auth/register', { username, email, password })
      const { token, username: userUsername, email: userEmail, role, id } = response.data
      const userData = { id, username: userUsername, email: userEmail, role }
      
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
      return { success: true }
    } catch (error) {
      console.error('Registration error:', error)
      
      // Handle network errors
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        return { success: false, error: 'Connection timeout. Please check if the backend server is running on http://localhost:8080' }
      }
      
      if (!error.response) {
        return { success: false, error: 'Cannot connect to server. Please ensure the backend is running on http://localhost:8080' }
      }
      
      const errorMessage = error.response?.data?.error || error.response?.data || 'Registration failed'
      return { success: false, error: typeof errorMessage === 'string' ? errorMessage : 'Registration failed. Please try again.' }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAdmin: user?.role === 'ADMIN'
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
