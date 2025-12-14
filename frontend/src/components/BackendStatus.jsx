import { useState, useEffect } from 'react'
import api from '../services/api'

const BackendStatus = () => {
  const [isOnline, setIsOnline] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    checkBackendStatus()
    const interval = setInterval(checkBackendStatus, 5000) // Check every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const checkBackendStatus = async () => {
    try {
      const response = await api.get('/health')
      setIsOnline(response.data.status === 'UP')
      setChecking(false)
    } catch (error) {
      setIsOnline(false)
      setChecking(false)
    }
  }

  if (checking) {
    return (
      <div style={{ 
        padding: '10px', 
        background: '#fff3cd', 
        color: '#856404',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        Checking backend connection...
      </div>
    )
  }

  if (!isOnline) {
    return (
      <div style={{ 
        padding: '15px', 
        background: '#f8d7da', 
        color: '#721c24',
        textAlign: 'center',
        fontSize: '14px',
        borderBottom: '2px solid #f5c6cb'
      }}>
        <strong>Backend server is not running!</strong>
        <br />
        Please start the backend server on http://localhost:8080
        <br />
        <small>Check the backend window or run: cd backend && mvn spring-boot:run</small>
      </div>
    )
  }

  return null
}

export default BackendStatus



