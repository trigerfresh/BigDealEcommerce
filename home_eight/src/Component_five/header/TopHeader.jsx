import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getUser } from '../../utils/auth'

const TopHeader = () => {
  // 1. State to track which dropdown is open
  const [langOpen, setLangOpen] = useState(false)
  const [currOpen, setCurrOpen] = useState(false)
  const [user, setUserState] = useState(null)
  useEffect(() => {
    const u = getUser()
    setUserState(u)
  }, [])

  return (
    <>
      <div className="top-header">
        <div className="custom-container">
          <div className="row">
            <div className="col-xl-5 col-md-7 col-sm-6">
              <div className="top-header-left">
                <div className="shpping-order">
                  <h6
                    style={{
                      fontFamily: `"Raleway", sans-serif, "PT Sans", sans-serif`,
                      color: '#ffffff',
                      textTransform: 'capitalize',
                      fontSize: '13px',
                    }}
                  >
                    free shipping on order over $99{' '}
                  </h6>
                </div>
                <div className="app-link">
                  <h6
                    style={{
                      fontFamily: `"Raleway", sans-serif, "PT Sans", sans-serif`,
                      color: '#ffffff',
                      textTransform: 'capitalize',
                      fontSize: '13px',
                    }}
                  >
                    Download app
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
                      <a href="#">help & contact</a>
                    </li>
                    <li>
                      <a href="#">todays deal</a>
                    </li>
                    <li>
                      <a href="#">track order</a>
                    </li>
                  </ul>
                </div>

                <div className="language-block" style={{ cursor: 'pointer' }}>
                  {/* 2. Language Dropdown */}
                  <div
                    className={`language-dropdown ${langOpen ? 'open' : ''}`}
                  >
                    <span
                      className="language-dropdown-click"
                      onClick={() => setLangOpen(!langOpen)}
                      style={{
                        color: '#ffffff',
                        fontFamily:
                          '"Raleway", sans-serif, "PT Sans", sans-serif',
                        fontSize: '13px',
                        fontWeight: '100',
                        textTransform: 'capitalize',
                      }}
                    >
                      english{' '}
                      <i className="fa fa-angle-down" aria-hidden="true"></i>
                    </span>
                    <ul
                      className={`language-dropdown-open ${langOpen ? 'show' : ''}`}
                      style={{ display: langOpen ? 'block' : 'none' }}
                    >
                      <li>
                        <a href="#" onClick={() => setLangOpen(false)}>
                          hindi
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={() => setLangOpen(false)}>
                          english
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={() => setLangOpen(false)}>
                          marathi
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* 3. Currency Dropdown */}
                  <div
                    className={`curroncy-dropdown ${currOpen ? 'open' : ''}`}
                  >
                    <span
                      className="curroncy-dropdown-click"
                      onClick={() => setCurrOpen(!currOpen)}
                      style={{
                        color: '#ffffff',
                        fontFamily:
                          '"Raleway", sans-serif, "PT Sans", sans-serif',
                        fontSize: '13px',
                        fontWeight: '100',
                        textTransform: 'capitalize',
                      }}
                    >
                      usd{' '}
                      <i className="fa fa-angle-down" aria-hidden="true"></i>
                    </span>
                    <ul
                      className={`curroncy-dropdown-open ${currOpen ? 'show' : ''}`}
                      style={{ display: currOpen ? 'block' : 'none' }}
                    >
                      <li>
                        <a href="#" onClick={() => setCurrOpen(false)}>
                          <i className="fa fa-inr"></i> inr
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={() => setCurrOpen(false)}>
                          <i className="fa fa-usd"></i> usd
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={() => setCurrOpen(false)}>
                          <i className="fa fa-eur"></i> eur
                        </a>
                      </li>
                    </ul>
                  </div>
                  {!user ? (
                    <li className="mobile-user m-1">
                      <Link to="/login">
                        <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          x="0px"
                          y="0px"
                          viewBox="0 0 512 512"
                          style={{ enableBackground: 'new 0 0 512 512' }}
                          xmlSpace="preserve"
                        >
                          <g>
                            <g>
                              <path
                                d="M256,0c-74.439,0-135,60.561-135,135s60.561,135,135,135s135-60.561,135-135S330.439,0,256,0z M256,240
                                                                                         c-57.897,0-105-47.103-105-105c0-57.897,47.103-105,105-105c57.897,0,105,47.103,105,105C361,192.897,313.897,240,256,240z"
                              ></path>
                            </g>
                          </g>
                          <g>
                            <g>
                              <path
                                d="M297.833,301h-83.667C144.964,301,76.669,332.951,31,401.458V512h450V401.458C435.397,333.05,367.121,301,297.833,301z
                                                                                         M451.001,482H451H61v-71.363C96.031,360.683,152.952,331,214.167,331h83.667c61.215,0,118.135,29.683,153.167,79.637V482z"
                              ></path>
                            </g>
                          </g>
                        </svg>
                      </Link>
                    </li>
                  ) : (
                    <Link to="/profile">
                      <img
                        src={
                          user.picture
                            ? `http://localhost:2600/uploads/${user.picture}`
                            : '/assets/img/download.png'
                        }
                        alt="user"
                        style={{
                          width: '40px',
                          height: '20px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          cursor: 'pointer',
                          position: 'relative',
                          top: '0px',
                          left: '5px',
                        }}
                      />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TopHeader
