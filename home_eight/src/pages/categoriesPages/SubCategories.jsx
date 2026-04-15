import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

const SubCategories = () => {
  const { name } = useParams()
  const navigate = useNavigate()
  const [subCategories, setSubCategories] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [activeCategory, setActiveCategory] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    fetch(`http://localhost:2600/api/subcategories/${encodeURIComponent(name)}`)
      .then((res) => res.json())
      .then((data) => {
        setSubCategories(data.data)
        if (!activeCategory && data.data.length > 0) {
          setActiveCategory(data.data[0].category_name)
        }
      })
      .catch((err) => console.error(err))
  }, [name])

  const mainItems = subCategories.slice(0, 5)
  const dropdownItems = subCategories.slice(5) // 5 se zyada saari yahan aayengi

  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName)
    navigate(`/subcategory/${encodeURIComponent(categoryName)}`)
    setMobileMenuOpen(false) // Click karne par sidebar band ho jaye
  }

  const linkStyle = (categoryName) => ({
    textDecoration: 'none',
    color: categoryName === activeCategory ? '#00008B' : '#333',
    fontWeight: categoryName === activeCategory ? 'bold' : 'normal',
    padding: '10px 15px',
    display: 'block',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  })

  return (
    <div className="container">
      {/* --- Desktop Navbar (Visible > 1024px) --- */}
      <div className="category-navbar d-none d-lg-block p-3 mb-4 border rounded">
        <ul
          className="d-flex align-items-center gap-5 mb-0"
          style={{
            listStyle: 'none',

            flexWrap: 'nowrap',
            // overflowX: 'auto',
          }}
        >
          {mainItems.map((item) => (
            <li key={item.id}>
              <span
                style={{
                  ...linkStyle(item.category_name),
                  padding: '5px 8px',
                }}
                onClick={() => handleCategoryClick(item.category_name)}
              >
                {item.category_name}
              </span>
            </li>
          ))}

          {/* View More Dropdown for Desktop */}
          {subCategories.length > 5 && (
            <li
              className="position-relative"
              style={{ cursor: 'pointer', color: '#777' }}
            >
              <span onClick={() => setShowDropdown(!showDropdown)}>
                {showDropdown ? 'Show Less ▴' : 'View More ▾'}
              </span>

              {showDropdown && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    background: '#fff',
                    border: '1px solid #ccc',
                    zIndex: 1000,
                    minWidth: '200px',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
                    borderRadius: '4px',
                  }}
                >
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {dropdownItems.map((item) => (
                      <li key={item.id} className="border-bottom">
                        <span
                          style={linkStyle(item.category_name)}
                          onClick={() =>
                            handleCategoryClick(item.category_name)
                          }
                        >
                          {item.category_name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          )}
        </ul>
      </div>

      {/* --- Mobile Header (Visible < 1024px) --- */}
      <div className="d-lg-none mb-3 d-flex justify-content-between align-items-center p-2 border rounded bg-light">
        <button
          className="btn btn-dark btn-sm"
          onClick={() => setMobileMenuOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* --- Sidebar (Mobile Only) --- */}
      <div className={`sidebar-container ${mobileMenuOpen ? 'open' : ''}`}>
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
        <div className="sidebar-menu">
          <div className="p-3 d-flex justify-content-between align-items-center border-bottom bg-light">
            {/* <h5 className="mb-0">Categories</h5> */}
            <h5 className="mb-0">Back</h5>
            <button
              className="btn-close"
              onClick={() => setMobileMenuOpen(false)}
            ></button>
          </div>
          <div className="sidebar-list">
            {subCategories.map((item) => (
              <span
                key={item.id}
                style={linkStyle(item.category_name)}
                className="border-bottom"
                onClick={() => handleCategoryClick(item.category_name)}
              >
                {item.category_name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="breadcrumb mb-4" style={{ fontSize: '14px' }}>
        <Link to="/" style={{ color: '#007bff', textDecoration: 'none' }}>
          Home
        </Link>
        <span className="mx-2"> &gt; </span>
        <span style={{ color: '#777' }}>{name}</span>
      </div>

      {/* Product Grid */}
      <div className="row">
        {subCategories.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            {/* <Link
              to={`/product-details/${item.id}`}
              style={{ textDecoration: 'none', color: 'inherit' }}
            > */}
            <div className="card text-center p-2 h-100 position-relative">
              <Link
                to={`/subcategory/${encodeURIComponent(item.category_name)}`}
                style={{ textDecoration: 'none', color: '#333' }}
              >
                <img
                  src={item.image}
                  alt={item.category_name || '/assets/img/sof.png'}
                  className="img-fluid"
                  style={{
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '6px',
                  }}
                  onError={(e) => (e.currentTarget.src = '/assets/img/sof.png')}
                />
                <h5 className="mt-2">{item.category_name}</h5>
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

export default SubCategories
