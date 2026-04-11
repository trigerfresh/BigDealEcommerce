import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import NewProduct from '../../Component_home/NewProduct/NewProduct'
import BottomProducts from './BottomProducts'

const SubCategory = () => {
  const { subcategory_name } = useParams()
  const [items, setItems] = useState([]) // can be subcategories or products
  const [showDropdown, setShowDropdown] = useState(false)
  const [categoryName, setCategoryName] = useState('')
  const [loading, setLoading] = useState(true)

  // Fetch subcategory data
  useEffect(() => {
    setLoading(true)
    fetch(
      `http://localhost:2600/api/subcategory/${encodeURIComponent(subcategory_name)}`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) {
          const item = data.data[0]
          setItems(data.data)
          setCategoryName(item.category_name)
        } else {
          setItems([]) // Empty items if no subcategory or products are found
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [subcategory_name])

  const mainItems = items.slice(0, 5)
  const dropdownItems = items.slice(5, 10)

  const isSubcategory = items[0]?.type === 'subcategory' || false

  // If loading, show a loader
  if (loading) {
    return <div className="text-center m-5">Loading...</div>
  }

  return (
    <div className="container mt-4">
      {/* Navbar for subcategories */}
      {isSubcategory && (
        <div
          className="category-navbar p-3 mb-4 border rounded w-100"
          style={{ position: 'relative' }}
        >
          <ul className="d-flex gap-3 flex-wrap mb-0">
            {mainItems.map((item) => (
              <li key={item.id} style={{ listStyle: 'none', color: '#777' }}>
                <Link
                  to={`/childcategory/${encodeURIComponent(
                    item.child_category || item.subcategory_name,
                  )}`}
                >
                  {item.subcategory_name}
                </Link>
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
                          <Link
                            to={`/childcategory/${encodeURIComponent(item.category_name)}`}
                          >
                            {item.subcategory_name}
                          </Link>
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

      {/* Breadcrumb */}
      <div className="breadcrumb mb-3" style={{ fontSize: '14px' }}>
        <Link to="/" style={{ paddingRight: '5px' }}>
          Home
        </Link>
        <span> &gt; </span>

        {/* Parent Category */}
        {categoryName && (
          <>
            <Link
              to={`/category/${encodeURIComponent(categoryName)}`}
              style={{ paddingLeft: '5px', color: '#777' }}
            >
              {categoryName}
            </Link>
            <span> &gt; </span>
          </>
        )}

        {/* Subcategory */}
        <span style={{ paddingLeft: '5px', color: '#000', fontWeight: 'bold' }}>
          {subcategory_name}
        </span>
      </div>

      {/* Product Grid or message if no products found */}
      {items.length === 0 ? (
        <>
          <div className="text-center w-100 m-5">
            <h4>No Products Found</h4>
          </div>

          {/* Show new products if no items are found */}
          <BottomProducts />
        </>
      ) : (
        <div className="row">
          {items.map((item) => (
            <div className="col-6 col-md-3 mb-4" key={item.productid}>
              <Link
                to={`/product-details/${item.productid}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="card text-center p-2 h-100 position-relative">
                  <img
                    src={item.image || '/assets/img/sof.png'}
                    alt={item.item_name}
                    className="img-fluid"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <h5 className="mt-2">{item.item_name}</h5>
                  <p>MRP: {item.mrp || 'N/A'}</p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SubCategory
