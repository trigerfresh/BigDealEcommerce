import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SearchInput = () => {
  const [search, setSearch] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)

  const navigate = useNavigate()

  const handleSearch1 = () => {
    setIsMobileSearchOpen(true)
  }

  const closeSearch = () => {
    setSearch('')
    setSuggestions([])
    setIsMobileSearchOpen(false)
  }

  const handleSearch = () => {
    if (!search.trim()) return
    setSuggestions([])

    navigate(`/search?q=${encodeURIComponent(search)}`)
    setSearch('')
  }

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!search.trim()) {
        setSuggestions([])
        return
      }

      try {
        const res = await axios.get(
          `http://localhost:2600/api/search?q=${search}`,
        )
        const data = res.data.data || []

        const uniqueSuggestions = Array.from(
          new Map(
            data.map((item) => [item.item_name.toLowerCase(), item]),
          ).values(),
        )

        setSuggestions(uniqueSuggestions || [])
      } catch (err) {
        console.error(err)
        setSuggestions([])
      }
    }
    const delay = setTimeout(fetchSuggestions, 100)
    return () => clearTimeout(delay)
  }, [search])

  return (
    <div
      className="input-block"
      style={{
        position: 'relative',
      }}
    >
      <div className="input-box">
        <form className="big-deal-form">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search a Product"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch()
              }}
            />
            {suggestions.length > 0 && (
              <div
                className={
                  isMobileSearchOpen
                    ? 'suggestion-box mobile-suggestion'
                    : 'suggestion-box'
                }
                style={{
                  top: '100%',
                  left: 0,
                  width: '100%',
                  background: '#ffff',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  maxHeight: '300px',
                  overflowY: 'auto',
                  zIndex: '999',
                }}
              >
                {suggestions.map((item) => (
                  <div
                    key={item.productid}
                    onClick={() => {
                      setSearch('')
                      setSuggestions([])
                      navigate(
                        `/search?q=${encodeURIComponent(item.item_name)}`,
                      )
                    }}
                    style={{ cursor: 'pointer', padding: '5px' }}
                  >
                    {item.item_name}
                  </div>
                ))}
              </div>
            )}

            <div className="input-group-prepend search-line">
              <select>
                <option>All Category</option>
                <option>industrial</option>
                <option>sports</option>
              </select>
            </div>
            <span className="search">
              <i className="fa fa-search"></i>
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SearchInput
