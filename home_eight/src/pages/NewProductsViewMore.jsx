import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import defaultImg from './download.jfif'

const NewProductsViewMore = () => {
  const { name } = useParams()
  const [subCategories, setSubCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:2600/api/newProduct`)
      .then((res) => res.json())
      .then((data) => {
        setSubCategories(data.data)
        setLoading(false)
      })
      .catch((err) => console.error(err))
  }, [])

  if (loading) {
    return (
      <p style={{ textAlign: 'center', padding: '5px' }}>Loading products...</p>
    )
  }

  return (
    <div className="container mt-2">
      {/* Product Grid */}
      <div className="row">
        {subCategories.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            <div className="card text-center p-2 h-100 position-relative">
              <Link
                to={`/newProduct/${encodeURIComponent(item.productid)}`}
                style={{
                  textDecoration: 'none',
                  color: '#333',
                }}
              >
                <img
                  src={item.image1 || defaultImg}
                  alt={item.category_name}
                  className="img-fluid border"
                  style={{
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                  }}
                  onError={(e) => (e.currentTarget.src = defaultImg)}
                />
                <h5
                  className="mt-2"
                  style={{
                    fontFamily: "'PT Sans', sans-serif",
                  }}
                >
                  {item.item_name.split(' ').slice(0, 2).join(' ')}
                </h5>

                <h2
                  className="mt-2"
                  style={{
                    fontSize: '14px',
                    fontFamily: "'PT Sans', sans-serif",
                    fontWeight: 'bold',
                    color: '#444444',
                  }}
                >
                  ₹{item.mrp_price}{' '}
                  <span style={{ textDecoration: 'line-through' }}>
                    ₹{item.sale_price}
                  </span>
                </h2>
              </Link>
            </div>
            {/* </Link> */}
          </div>
        ))}
      </div>

      {/* --- Custom CSS for Sidebar & View More --- */}
      <style>{`
        /* Sidebar Styling */
        .sidebar-container {
          position: fixed;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          z-index: 9999;
          transition: 0.3s ease-in-out;
          visibility: hidden;
        }
        .sidebar-container.open {
          left: 0;
          visibility: visible;
        }
        .sidebar-overlay {
          position: absolute;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
        }
        .sidebar-menu {
          position: absolute;
          width: 280px;
          height: 100%;
          background: #fff;
          box-shadow: 4px 0 10px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
        }
        .sidebar-list {
          overflow-y: auto;
          flex: 1;
        }

        /* Desktop specific tweaks */
        @media (min-width: 1024px) {
          .d-lg-block { display: block !important; }
          .d-lg-none { display: none !important; }
        }
      `}</style>
    </div>
  )
}

export default NewProductsViewMore
