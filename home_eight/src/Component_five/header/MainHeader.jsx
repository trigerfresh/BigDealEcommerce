import React, { useEffect, useState } from 'react'
import defaultImg from './download.jfif'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const MainHeader = () => {
  const [categories, setCategories] = useState([])
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const [contactData, setContactData] = useState([])

  const navigate = useNavigate()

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

  useEffect(() => {
    fetch('http://localhost:2600/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data.data))
      .catch((err) => console.error('Error fetching data: ', err))
  }, [])

  return (
    <>
      <div className="category-header pb-2">
        <div className="custom-container">
          <div className="row">
            <div className="col-12">
              <div className="navbar-menu">
                <div className="category-left">
                  <div className=" nav-block">
                    <div className="nav-left">
                      <nav
                        className="navbar collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarToggleExternalContent"
                        aria-expanded="false"
                      >
                        <button
                          className="navbar-toggler"
                          type="button"
                          onClick={() => setCategoryOpen(!categoryOpen)}
                        >
                          <span className="navbar-icon">
                            <i className="fa fa-arrow-down"></i>
                          </span>
                        </button>
                        <h5
                          className="mb-0 ms-3 text-white title-font"
                          onClick={() => setCategoryOpen(!categoryOpen)}
                        >
                          Shop by category
                        </h5>
                      </nav>
                      <div
                        className={`nav-desk ${categoryOpen ? 'open' : ''}`}
                        style={{
                          // marginRight: '2px',
                          // marginTop: '5px',
                          width: '500px',
                          display: categoryOpen ? 'block' : 'none', // React controlled
                        }}
                      >
                        <ul className="nav-cat title-font border">
                          {categories.map((cat) => (
                            <li
                              key={cat._id || cat.id}
                              style={{ listStyle: 'none' }}
                            >
                              <Link
                                to={`/category/${encodeURIComponent(cat?.primary_categories_name)}`}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  textDecoration: 'none',
                                }}
                              >
                                <img
                                  src={cat.image || defaultImg}
                                  alt={cat.name}
                                  style={{
                                    width: '40px',
                                    height: '30px',
                                    objectFit: 'cover',
                                    flexShrink: 0,
                                    border: '1px solid gray',
                                  }}
                                  onError={(e) => {
                                    e.currentTarget.src = defaultImg
                                  }}
                                />
                                <span
                                  style={{
                                    fontSize: '14px',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                  }}
                                >
                                  {cat.primary_categories_name}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="input-block  pt-1">
                    <div className="input-box">
                      <form className="big-deal-form">
                        <div className="input-group ">
                          <span className="search">
                            <i className="fa fa-search"></i>
                          </span>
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
                          <select
                            style={{ fontFamily: "'Montserrat', sans-serif" }}
                          >
                            <option>All Category</option>
                            <option>indurstrial</option>
                            <option>sports</option>
                          </select>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="category-right">
                  <div className="contact-block">
                    <div>
                      <i className="fa fa-volume-control-phone  pt-1"></i>
                      <span>
                        <span
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {contactData[0]?.contact_phone}
                        </span>
                      </span>
                    </div>
                  </div>
                  {/* <div className="btn-group">
                    <div
                      className="gift-block"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <div className="grif-icon">
                        <i className="icon-gift"></i>
                      </div>
                      <div className="gift-offer">
                        <p>gift box</p>
                        <span>Festivel Offer</span>
                      </div>
                    </div>
                    <div
                      className="dropdown-menu gift-dropdown"
                      style={{ margin: '0px' }}
                    >
                      <div className="media">
                        <div className="me-3">
                          <img
                            src="../assets/images/icon/1.png"
                            alt="Generic placeholder image"
                          />
                        </div>
                        <div className="media-body">
                          <h5 className="mt-0">Billion Days</h5>
                          <p>
                            <img
                              src="../assets/images/icon/currency.png"
                              className="cash"
                              alt="gift-block"
                            />{' '}
                            Flat Rs. 270 Rewards
                          </p>
                        </div>
                      </div>
                      <div className="media">
                        <div className="me-3">
                          <img
                            src="../assets/images/icon/2.png"
                            alt="Generic placeholder image"
                          />
                        </div>
                        <div className="media-body">
                          <h5 className="mt-0">Fashion Discount</h5>
                          <p>
                            <img
                              src="../assets/images/icon/fire.png"
                              className="fire"
                              alt="gift-block"
                            />
                            Extra 10% off (upto Rs. 10,000*){' '}
                          </p>
                        </div>
                      </div>
                      <div className="media">
                        <div className="me-3">
                          <img
                            src="../assets/images/icon/3.png"
                            alt="Generic placeholder image"
                          />
                        </div>
                        <div className="media-body">
                          <h5 className="mt-0">75% off Store</h5>
                          <p>No coupon code is required.</p>
                        </div>
                      </div>
                      <div className="media">
                        <div className="me-3">
                          <img
                            src="../assets/images/icon/6.png"
                            alt="Generic placeholder image"
                          />
                        </div>
                        <div className="media-body">
                          <h5 className="mt-0">Upto 50% off</h5>
                          <p>Buy popular phones under Rs.20.</p>
                        </div>
                      </div>
                      <div className="media">
                        <div className="me-3">
                          <img
                            src="../assets/images/icon/5.png"
                            alt="Generic placeholder image"
                          />
                        </div>
                        <div className="media-body">
                          <h5 className="mt-0">Beauty store</h5>
                          <p>
                            <img
                              src="../assets/images/icon/currency.png"
                              className="cash"
                              alt="curancy"
                            />{' '}
                            Flat Rs. 270 Rewards
                          </p>
                        </div>
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        {suggestions.length > 0 && (
          <div
            className={
              isMobileSearchOpen
                ? 'suggestion-box mobile-suggestion'
                : 'suggestion-box'
            }
            style={{
              top: '200px' /* input ke niche */,
              left: '27.3%',
              width: '19%',
              background: '#fff',
              border: '1px solid #ddd',
              // zIndex: '9999',
              borderRadius: '6px',
              maxHeight: '300px',
              // overflowY: 'auto',
            }}
          >
            {suggestions.map((item) => (
              <div
                key={item.productid}
                onClick={() => {
                  setSearch('')
                  setSuggestions([])
                  navigate(`/search?q=${encodeURIComponent(item.item_name)}`)
                }}
                style={{ cursor: 'pointer', padding: '5px' }}
              >
                {item.item_name}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default MainHeader
