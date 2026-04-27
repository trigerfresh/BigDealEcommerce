import React, { useState, useEffect } from 'react'
import axios from 'axios'
import defaultCategoryImg from '/assets/images/defaultImg.png'
import { Link } from 'react-router-dom'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const CategoryNav = () => {
  const [desktopOpen, setDesktopOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [categories, setCategories] = useState([])

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5)
  }
  useEffect(() => {
    axios
      .get(`http://localhost:2600/api/categories`)
      .then((res) => {
        const data = res.data?.data || res.data?.categories || res.data || []
        // console.log("Categories length:", categories.length);
        if (Array.isArray(data)) {
          const shuffled = shuffleArray(data)
          setCategories(shuffled)
        } else {
          setCategories([])
        }
      })
      .catch((err) => {
        console.error('Error fetching categories:', err)
        setCategories([])
      })
  }, [])
  return (
    <div className="layout-header3">
      <div className="row">
        <div className="col-12 d-flex">
          <div className="main-menu">
            <div className="menu-left">
              {/* ===== MOBILE NAV ===== */}
              <div className="sm-nav-block">
                <span
                  className="sm-nav-btn"
                  onClick={() => setMobileOpen(!mobileOpen)}
                >
                  <i className="fa fa-bars"></i>
                </span>

                {mobileOpen && (
                  <ul className="nav-slide">
                    <li>
                      <div
                        className="nav-sm-back"
                        onClick={() => setMobileOpen(false)}
                      >
                        Back <i className="fa fa-angle-right ps-2"></i>
                      </div>
                    </li>

                    {Array.isArray(categories) &&
                      categories.map((cat) => (
                        // <li key={cat._id}>
                        <li key={cat.id}>
                          {/* <Link to={`/layout3/category/${cat._id}`}> */}
                          <Link
                            to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                          >
                            {cat.primary_categories_name || 'No Name'}
                            {/* cat.primary_categories_name */}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </div>

              {/* ===== DESKTOP NAV ===== */}
              <div className="nav-block pb-5">
                <div className="nav-left">
                  <nav className="navbar">
                    <button
                      className="navbar-toggler"
                      type="button"
                      onClick={() => setDesktopOpen(!desktopOpen)}
                    >
                      <span className="navbar-icon">
                        <i
                          className={`fa ${
                            desktopOpen ? 'fa-angle-up' : 'fa-angle-down'
                          }`}
                        ></i>
                      </span>
                    </button>

                    <h5
                      className="mb-0 text-white title-font"
                      onClick={() => setDesktopOpen(!desktopOpen)}
                      style={{ cursor: 'pointer' }}
                    >
                      SHOP BY CATEGORY
                    </h5>
                  </nav>

                  {desktopOpen && (
                    <div className="nav-desk">
                      <ul className="nav-cat title-font">
                        {Array.isArray(categories) &&
                          categories.map((cat) => (
                            // <li key={cat._id}>
                            <li key={cat.id}>
                              {/* <Link to={`/layout3/category/${cat._id}`}> */}
                              <Link
                                to={`/category/${encodeURIComponent(cat.primary_categories_name)}`}
                              >
                                <img
                                  src={
                                    cat.image
                                      ? `${cat.image}`
                                      : defaultCategoryImg
                                  }
                                  alt={cat.primary_categories_name}
                                  // cat.primary_categories_name
                                  style={{ width: '30px', marginRight: '8px' }}
                                  onError={(e) => {
                                    e.currentTarget.src = defaultCategoryImg
                                  }}
                                />
                                {/* cat.primary_categories_name */}
                                {cat.primary_categories_name || 'cat name'}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryNav
