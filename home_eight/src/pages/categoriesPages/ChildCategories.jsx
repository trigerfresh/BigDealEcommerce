//
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ChildCategories = () => {
  const { subcategory_name } = useParams()
  const [items, setItems] = useState([]) // can be subcategories, child categories, or products
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    fetch(
      `http://localhost:2600/api/childcategory/${encodeURIComponent(
        subcategory_name,
      )}`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setItems(data.data)
      })
      .catch((err) => console.error(err))
  }, [subcategory_name])

  // For navbar dropdown: show first 5 in main, rest in dropdown
  const mainItems = items.slice(0, 5)
  const dropdownItems = items.slice(5, 10)

  // Show navbar if items are subcategory or child_category
  const showNavbar =
    items[0]?.type === 'subcategory' || items[0]?.type === 'child_category'

  return (
    <div className="container mt-4">
      {/* Navbar for subcategories or child categories */}
      {showNavbar && (
        <div
          className="category-navbar p-3 mb-4 border rounded w-100"
          style={{ position: 'relative' }}
        >
          <ul className="d-flex gap-3 flex-wrap mb-0">
            {mainItems.map((item) => (
              <li
                key={item.id}
                style={{ listStyle: 'none', color: '#777', cursor: 'pointer' }}
              >
                {item.subcategory_name || item.child_category}
              </li>
            ))}

            {items.length > 5 && (
              <li
                style={{
                  cursor: 'pointer',
                  color: '#777',
                  position: 'relative',
                }}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {showDropdown ? 'Show Less' : 'View More'}

                {showDropdown && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: '-15px',
                      background: '#fff',
                      border: '1px solid #ccc',
                      padding: '10px',
                      zIndex: 100,
                      minWidth: '200px',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    }}
                  >
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                      {dropdownItems.map((item) => (
                        <li
                          key={item.id}
                          style={{
                            padding: '5px 0',
                            borderBottom: '1px solid #eee',
                            color: '#777',
                          }}
                        >
                          {item.subcategory_name || item.child_category}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            )}
          </ul>
        </div>
      )}

      {/* Grid for subcategories, child categories, or products */}
      <div className="row">
        {items.map((item) => (
          <div className="col-6 col-md-3 mb-4" key={item.id || item.productid}>
            <Link
              to={`/product-details/${item.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="card text-center p-2 h-100 position-relative">
                {/* Action icons for products */}

                <img
                  src={item.image || '/assets/img/sof.png'}
                  alt={
                    item.subcategory_name ||
                    item.child_category ||
                    item.item_name
                  }
                  className="img-fluid"
                  style={{
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                  }}
                  onError={(e) => {
                    e.currentTarget.src = '/assets/img/sof.png'
                  }}
                />

                <h5 className="mt-2">
                  {item.subcategory_name ||
                    item.child_category ||
                    item.item_name}
                </h5>

                {/* Show product details if this is a product */}
                {item.type === 'product' && (
                  <div style={{ color: '#555', marginTop: '5px' }}>
                    <p>MRP: {item.mrp || 'N/A'}</p>
                    <p>Stock: {item.stock > 0 ? item.stock : 'Out of Stock'}</p>
                  </div>
                )}
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ChildCategories
