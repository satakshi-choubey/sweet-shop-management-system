import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import SweetCard from '../components/SweetCard'
import AdminPanel from '../components/AdminPanel'
import SearchFilter from '../components/SearchFilter'
import '../styles/Dashboard.css'

const Dashboard = () => {
  const { user, logout, isAdmin, loading: authLoading } = useAuth()
  const navigate = useNavigate()
  const [sweets, setSweets] = useState([])
  const [allSweets, setAllSweets] = useState([]) // Store all sweets for category dropdown
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login')
      return
    }
    if (user) {
      fetchAllSweets()
    }
  }, [user, authLoading, navigate])

  const fetchAllSweets = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.get('/sweets')
      setSweets(response.data)
      setAllSweets(response.data) // Store for category dropdown
    } catch (err) {
      setError('Failed to fetch sweets')
      console.error(err)
      if (err.response?.status === 401) {
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSearchResults = (results) => {
    setSweets(results)
  }

  const handlePurchase = async (id) => {
    try {
      const response = await api.post(`/sweets/${id}/purchase`)
      // Update the sweet in the list
      setSweets(sweets.map(sweet => 
        sweet.id === id ? response.data : sweet
      ))
      // Also update allSweets for category dropdown
      setAllSweets(allSweets.map(sweet => 
        sweet.id === id ? response.data : sweet
      ))
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.response?.data || 'Purchase failed'
      alert(typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage))
    }
  }

  const handleSweetUpdate = () => {
    fetchAllSweets()
  }

  if (authLoading || loading && sweets.length === 0) {
    return (
      <div className="dashboard">
        <div className="loading">Loading sweets...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Sweet Shop Management System</h1>
        <div className="user-info">
          <span>Welcome, {user?.username} ({user?.role})</span>
          <button onClick={logout} className="btn-logout">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        {isAdmin && (
          <AdminPanel onSweetUpdate={handleSweetUpdate} />
        )}

        <SearchFilter 
          allSweets={allSweets}
          onSearchResults={handleSearchResults}
          onShowAll={fetchAllSweets}
          onLoading={setLoading}
        />

        {error && <div className="error-message">{error}</div>}

        <div className="sweets-grid">
          {loading ? (
            <div className="loading-message">Loading...</div>
          ) : sweets.length === 0 ? (
            <div className="no-sweets">No sweets found</div>
          ) : (
            sweets.map(sweet => (
              <SweetCard
                key={sweet.id}
                sweet={sweet}
                onPurchase={handlePurchase}
                isAdmin={isAdmin}
                onSweetUpdate={handleSweetUpdate}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
