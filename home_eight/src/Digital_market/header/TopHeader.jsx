import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getUser } from '../../utils/auth'
import axios from 'axios'

const TopHeader = () => {
  const [user, setUserState] = useState(null)
  const [contactData, setContactData] = useState([])
  const [openDropdown, setOpenDropdown] = useState(false)

  useEffect(() => {
    axios
      .get('http://localhost:2600/api/footer')
      .then((res) => {
        setContactData(res.data?.data || [])
      })
      .catch((err) => {
        console.error('Error fetching data : ', err)
      })
  })

  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  useEffect(() => {
    const $ = window.$

    if (!$) return

    $('.language-dropdown-open').slideUp()
    $('.curroncy-dropdown-open').slideUp()

    const handleLanguage = () => {
      $('.language-dropdown-open').slideToggle()
    }
    const handleCurroncy = () => {
      $('.curroncy-dropdown-open').slideToggle()
    }

    $('.language-dropdown-click').on('click', handleLanguage)
    $('.curroncy-dropdown-click').on('click', handleCurroncy)

    // cleanup
    return () => {
      $('.language-dropdown-click').off('click', handleLanguage)
      $('.curroncy-dropdown-click').off('click', handleCurroncy)
    }
  }, [])

  return (
    <div className="top-header">
      <div className="custom-container">
        <div className="row">
          <div className="col-xl-5 col-md-7 col-sm-6">
            <div className="top-header-left">
              <div className="shpping-order">
                <h6
                  style={{
                    fontFamily: '"Raleway", sansSerif, "PT Sans", sans-serif',
                    color: '#ffffff',
                    textTransform: 'capitalize',
                    fontSize: '13px',
                  }}
                >
                  free shipping on order over $99{' '}
                </h6>{' '}
              </div>
              <div className="app-link">
                <h6
                  style={{
                    fontSize: '13px',
                    color: '#ffffff',
                    textTransform: 'capitalize',
                    fontFamily: '"Raleway", sans-serif, "PT Sans", sans-serif',
                  }}
                >
                  Download aap
                </h6>
                <ul>
                  <li>
                    <a>
                      <i className="fa fa-apple"></i>
                    </a>
                  </li>
                  <li>
                    <a>
                      <i className="fa fa-android"></i>
                    </a>
                  </li>
                  <li>
                    <a>
                      <i className="fa fa-windows"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-xl-7 col-md-5 col-sm-6">
            <div className="top-header-right">
              <div className="top-menu-block">
                <ul>
                  <li>
                    <a href="#">gift cards</a>
                  </li>
                  <li>
                    <a href="#">Notifications</a>
                  </li>
                  <li>
                    <a href="#">help &amp; contact</a>
                  </li>
                  <li>
                    <a href="#">todays deal</a>
                  </li>
                  <li>
                    <a href="#">track order</a>
                  </li>
                  <li>
                    <a href="#">shipping </a>
                  </li>
                  <li>
                    <a href="#">easy returns</a>
                  </li>
                </ul>
              </div>
              <div className="language-block">
                {!user ? (
                  <li className="mobile-user m-1">
                    <Link to="/login">Login</Link>
                  </li>
                ) : (
                  <li
                    className="mobile-user"
                    style={{
                      listStyle: 'none',
                      position: 'relative',
                    }}
                  >
                    <div
                      onClick={() => setOpenDropdown(!openDropdown)}
                      style={{
                        color: '#fff',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        userSelect: 'none',
                      }}
                    >
                      My Account <i className="fa fa-angle-down"></i>
                    </div>

                    {openDropdown && (
                      <ul
                        style={{
                          position: 'absolute',
                          top: '35px',
                          right: 0,
                          background: '#fff',
                          minWidth: '100px',
                          padding: '8px 0',
                          margin: 0,
                          listStyle: 'none',
                          borderRadius: '6px',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
                          zIndex: 99999,
                          display: 'block',
                        }}
                      >
                        <li style={{ display: 'block' }}>
                          <Link
                            to="/profile"
                            style={{
                              display: 'block',
                              // width: '100%',
                              padding: '10px 15px',
                              color: '#000',
                              textDecoration: 'none',
                            }}
                          >
                            My Profile
                          </Link>
                        </li>

                        <li style={{ display: 'block' }}>
                          <Link
                            to="/wishlistPage"
                            style={{
                              display: 'block',
                              // width: '100%',
                              padding: '10px 15px',
                              color: '#000',
                              textDecoration: 'none',
                            }}
                          >
                            Wishlist
                          </Link>
                        </li>

                        <li style={{ display: 'block' }}>
                          <Link
                            to="/cartPage"
                            style={{
                              display: 'block',
                              // width: '100%',
                              padding: '10px 15px',
                              color: '#000',
                              textDecoration: 'none',
                            }}
                          >
                            Cart
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TopHeader
