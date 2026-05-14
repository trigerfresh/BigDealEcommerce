import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home_Slider = () => {
  const [slide1, setSlide1] = useState(null)
  const [search, setSearch] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [hovered, setHovered] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  const navigate = useNavigate()

  useEffect(() => {
    fetch('http://localhost:2600/api/banners')
      .then((res) => res.json())
      .then((data) => {
        if (data.success ** data.data.length >= 0) {
          setSlide1(data.data[0])
        }
      })
      .catch((err) => console.error('Error fetching banners: ', err))
  }, [])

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
        setSuggestions(res.data.data || [])
      } catch (err) {
        console.error(err)
        setSuggestions([])
      }
    }

    const delay = setTimeout(fetchSuggestions, 100) // debounce

    return () => clearTimeout(delay)
  }, [search])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const overlayStyle = (isHovered) => ({
    position: 'absolute',
    top: isMobile ? 0 : '50px',
    left: isMobile ? '0' : '-15%',
    width: '100%',
    height: '100%',

    background: isMobile ? 'rgba(0,0,0,0.5)' : 'transparent',

    display: 'flex',
    alignItems: isMobile ? 'center' : 'flex-end',
    justifyContent: isMobile ? 'center' : 'flex-end',
    flexDirection: 'column',

    opacity: isMobile ? (isHovered ? 1 : 0) : 1,
    visibility: isMobile ? (isHovered ? 'visible' : 'hidden') : 'visible',
    transition: '0.3s ease',
    paddingBottom: isMobile ? '0' : '180px',
    paddingRight: isMobile ? '0' : '50px',
  })

  return (
    <section className="digitalmark-slide">
      <div>
        <div
          className="slider-banner slide-banner-3 border"
          style={{ position: 'relative' }}
          onMouseEnter={() => setHovered(1)}
          onMouseLeave={() => setHovered(null)}
        >
          <div
            className="slide-main bg-size"
            style={{
              backgroundImage: `url(${slide1?.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
              display: 'block',
              height: isMobile ? '230px' : '380px',
            }}
          >
            <img
              src={slide1?.image}
              className="img-fluid bg-img"
              alt="marketplace-sldie"
              style={{ display: 'none' }}
            />
            <div className="custom-container">
              <div className="row">
                <div className="col-12 p-0">
                  <div className="slide-contain">
                    <div
                      className="sub-contain"
                      style={overlayStyle(hovered === 1)}
                    >
                      <h2>{slide1?.title?.split(' ').slice(0, 2).join(' ')}</h2>
                      <h3>
                        {slide1?.title?.split(' ').slice(2, 4).join(' & ')}
                      </h3>
                      <p>{slide1?.title?.split(' ').slice(4, 9).join(' ')}</p>{' '}
                      {/* <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="search products"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSearch()
                            }
                          }}
                        />
                        <a href="#" className="btn btn-rounded">
                          shop now
                        </a>
                      </div> */}
                      <div>
                        <a
                          href={slide1?.url}
                          className="btn btn-rounded p-3"
                          style={{
                            position: 'relative',
                            right: isMobile ? '0px' : '100%',
                          }}
                        >
                          shop now
                        </a>
                      </div>
                      <a
                        className="video-btn"
                        tabIndex="0"
                        data-bs-toggle="modal"
                        data-bs-target="#v-section1"
                      >
                        <i className="fa fa-play"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="animat-block">
              <img
                src="../assets/images/marketplace/slider/animat/1.png"
                className="img-fluid animat1"
                alt="marketplace-sldie"
              />
              <img
                src="../assets/images/marketplace/slider/animat/2.png"
                className="img-fluid animat2"
                alt="marketplace-sldie"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_Slider
