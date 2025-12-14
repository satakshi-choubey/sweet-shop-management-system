import { useState } from 'react'
import api from '../services/api'
import '../styles/SearchFilter.css'

const SearchFilter = ({ allSweets, onSearchResults, onShowAll, onLoading }) => {
  const [searchName, setSearchName] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [searching, setSearching] = useState(false)

  // Get unique categories from all sweets
  const categories = [...new Set(allSweets.map(sweet => sweet.category))].sort()

  const handleSearch = async () => {
    setSearching(true)
    if (onLoading) onLoading(true)

    try {
      const params = new URLSearchParams()
      if (searchName && searchName.trim()) {
        params.append('name', searchName.trim())
      }
      if (selectedCategory) {
        params.append('category', selectedCategory)
      }
      if (minPrice) {
        params.append('minPrice', minPrice)
      }
      if (maxPrice) {
        params.append('maxPrice', maxPrice)
      }

      const queryString = params.toString()
      const url = queryString ? `/sweets/search?${queryString}` : '/sweets'
      
      const response = await api.get(url)
      onSearchResults(response.data)
    } catch (err) {
      console.error('Search failed:', err)
      onSearchResults([])
      const errorMessage = err.response?.data?.error || err.response?.data || 'Search failed'
      alert(typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage))
    } finally {
      setSearching(false)
      if (onLoading) onLoading(false)
    }
  }

  const clearFilters = () => {
    setSearchName('')
    setSelectedCategory('')
    setMinPrice('')
    setMaxPrice('')
    // Show all sweets
    if (onShowAll) {
      onShowAll()
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="search-filter">
      <div className="filter-group">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
      </div>

      <div className="filter-group">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <input
          type="number"
          step="0.01"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          onKeyPress={handleKeyPress}
          className="price-input"
        />
        <input
          type="number"
          step="0.01"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          onKeyPress={handleKeyPress}
          className="price-input"
        />
      </div>

      <div className="filter-actions">
        <button 
          onClick={handleSearch} 
          disabled={searching} 
          className="btn-search"
        >
          {searching ? 'Searching...' : 'Search'}
        </button>
        <button onClick={clearFilters} className="btn-clear">Clear</button>
      </div>
    </div>
  )
}

export default SearchFilter
