import axios from 'axios'
import React, { useEffect, useState } from 'react'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const TopBrandPanel = () => {
  const [categories, setCategories] = useState([])
  const [showDropdown, setShowDropdown] = useState(false) // Track if dropdown is open

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/activeprimarycategories`)
      .then((res) => {
        const data = res.data?.data || res.data?.categories || res.data || []
        setCategories(Array.isArray(data) ? data : [])
      })
      .catch((err) => {
        console.error('Error fetching categories:', err)
        setCategories([])
      })
  }, [])

  const first8 = categories.slice(0, 8) // First 8 categories
  const remaining = categories.slice(8) // Remaining categories for dropdown

  return (
    <section className="brand-panel">
      <div className="brand-panel-box">
        <div className="brand-panel-contain">
          <ul>
            <li>
              All<span>:</span>
            </li>

            {/* Show first 8 categories */}
            {first8.map((cat) => (
              <li key={cat._id}>
                <a href={cat.link || '#'}>
                  {cat.primaryCategoriesName || 'No Name'}
                </a>
              </li>
            ))}

            {/* Show "View More" if there are more categories */}
            {remaining.length > 0 && (
              <li>
                <button
                  onClick={() => setShowDropdown((prev) => !prev)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  {showDropdown ? 'Hide' : 'View More'}
                </button>

                {/* Dropdown list */}
                {showDropdown && (
                  <ul
                    style={{
                      marginTop: '5px',
                      listStyle: 'none',
                      paddingLeft: 0,
                    }}
                  >
                    {remaining.map((cat) => (
                      <li key={cat._id}>
                        <a href={cat.link || '#'}>
                          {cat.primaryCategoriesName || 'No Name'}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default TopBrandPanel
