import { useState, useEffect } from 'react'
import api from '../services/api'
import '../styles/SweetCard.css'

const SweetCard = ({ sweet, onPurchase, isAdmin, onSweetUpdate }) => {
  const [showEditForm, setShowEditForm] = useState(false)
  const [showRestockForm, setShowRestockForm] = useState(false)
  const [editForm, setEditForm] = useState({
    name: sweet.name,
    category: sweet.category,
    price: sweet.price,
    quantity: sweet.quantity
  })
  const [restockQuantity, setRestockQuantity] = useState('')
  const [loading, setLoading] = useState(false)

  // Update form when sweet changes
  useEffect(() => {
    setEditForm({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price,
      quantity: sweet.quantity
    })
  }, [sweet])

  const handleEdit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.put(`/sweets/${sweet.id}`, {
        name: editForm.name,
        category: editForm.category,
        price: parseFloat(editForm.price),
        quantity: parseInt(editForm.quantity)
      })
      setShowEditForm(false)
      onSweetUpdate()
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.response?.data || 'Update failed'
      alert(typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage))
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) return
    
    try {
      await api.delete(`/sweets/${sweet.id}`)
      onSweetUpdate()
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.response?.data || 'Delete failed'
      alert(typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage))
    }
  }

  const handleRestock = async (e) => {
    e.preventDefault()
    if (!restockQuantity || parseInt(restockQuantity) <= 0) {
      alert('Please enter a valid quantity')
      return
    }
    
    setLoading(true)
    try {
      await api.post(`/sweets/${sweet.id}/restock`, { 
        quantity: parseInt(restockQuantity) 
      })
      setShowRestockForm(false)
      setRestockQuantity('')
      onSweetUpdate()
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.response?.data || 'Restock failed'
      alert(typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage))
    } finally {
      setLoading(false)
    }
  }

  const isOutOfStock = sweet.quantity === 0

  return (
    <div className={`sweet-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      {isOutOfStock && (
        <div className="out-of-stock-badge">Out of Stock</div>
      )}
      
      <div className="sweet-info">
        <h3>{sweet.name}</h3>
        <p className="sweet-category">{sweet.category}</p>
        <p className="sweet-price">${sweet.price}</p>
        <p className={`sweet-quantity ${isOutOfStock ? 'zero-stock' : ''}`}>
          Stock: {sweet.quantity}
        </p>
      </div>

      <div className="sweet-actions">
        <button
          onClick={() => onPurchase(sweet.id)}
          disabled={isOutOfStock}
          className={`btn-purchase ${isOutOfStock ? 'disabled' : ''}`}
        >
          {isOutOfStock ? 'Out of Stock' : 'Purchase'}
        </button>

        {isAdmin && (
          <>
            <button 
              onClick={() => {
                setShowEditForm(!showEditForm)
                setShowRestockForm(false)
              }} 
              className="btn-edit"
            >
              Edit
            </button>
            <button 
              onClick={() => {
                setShowRestockForm(!showRestockForm)
                setShowEditForm(false)
              }} 
              className="btn-restock"
            >
              Restock
            </button>
            <button onClick={handleDelete} className="btn-delete">
              Delete
            </button>
          </>
        )}
      </div>

      {showEditForm && isAdmin && (
        <form onSubmit={handleEdit} className="edit-form">
          <input
            type="text"
            placeholder="Name"
            value={editForm.name}
            onChange={(e) => setEditForm({...editForm, name: e.target.value})}
            required
          />
          <input
            type="text"
            placeholder="Category"
            value={editForm.category}
            onChange={(e) => setEditForm({...editForm, category: e.target.value})}
            required
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={editForm.price}
            onChange={(e) => setEditForm({...editForm, price: e.target.value})}
            required
            min="0.01"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={editForm.quantity}
            onChange={(e) => setEditForm({...editForm, quantity: parseInt(e.target.value) || 0})}
            required
            min="0"
          />
          <div className="form-buttons">
            <button type="submit" disabled={loading} className="btn-save">
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button 
              type="button" 
              onClick={() => setShowEditForm(false)} 
              className="btn-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {showRestockForm && isAdmin && (
        <form onSubmit={handleRestock} className="restock-form">
          <input
            type="number"
            placeholder="Quantity to add"
            value={restockQuantity}
            onChange={(e) => setRestockQuantity(e.target.value)}
            required
            min="1"
          />
          <div className="form-buttons">
            <button type="submit" disabled={loading} className="btn-save">
              {loading ? 'Restocking...' : 'Restock'}
            </button>
            <button 
              type="button" 
              onClick={() => {
                setShowRestockForm(false)
                setRestockQuantity('')
              }} 
              className="btn-cancel"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default SweetCard
