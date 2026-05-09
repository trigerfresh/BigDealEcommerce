import React, { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_BASE_URL

const Footer = () => {
  const [contactData, setContactData] = useState([])
  const [siteSettings, setSiteSettings] = useState(null)
  const loadedScripts = []

  useEffect(() => {
    axios
      .get('http://localhost:2600/api/footer')
      .then((res) => {
        setContactData(res.data?.data || [])
      })
      .catch((err) => {
        console.error('Error fetching contact data:', err)
      })
  }, [])

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/get-siteSettings`)
      .then((res) => {
        setSiteSettings(res.data?.getSiteSettings || null)
      })
      .catch((err) => {
        console.error('Error fetching site settings:', err)
      })
  }, [])

  // useEffect(() => {
  //   const scripts = [
  //     '/assets/js/jquery-3.3.1.min.js',
  //     '/assets/js/slick.js',
  //     '/assets/js/tippy-popper.min.js',
  //     '/assets/js/tippy-bundle.iife.min.js',
  //     '/assets/js/popper.min.js',
  //     '/assets/js/menu.js',
  //     // "/assets/js/timer2.js",
  //     '/assets/js/feather.min.js',
  //     '/assets/js/feather-icon.js',
  //     '/assets/js/bootstrap-notify.min.js',
  //     '/assets/js/bootstrap.js',
  //     '/assets/js/slider-animat-two.js',
  //     '/assets/js/script.js',
  //     '/assets/js/modal.js',
  //   ]

  //   scripts.forEach((src) => {
  //     const script = document.createElement('script')
  //     script.src = src
  //     script.async = false
  //     document.body.appendChild(script)
  //     loadedScripts.push(script)
  //   })

  //   // Optional cleanup
  //   return () => {
  //     // scripts.forEach((src) => {
  //     loadedScripts.forEach((script) => {
  //       document.body.removeChild(script)
  //     })
  //   }
  // }, [])

  return (
    <footer>
      <div>
        <div className="footer1">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="footer-main">
                  {/* My Account */}
                  <div className="footer-box">
                    <div className="footer-title">
                      <h5>my account</h5>
                    </div>
                    <div className="footer-contant">
                      <ul>
                        <li>
                          <a href="#">about us</a>
                        </li>
                        <li>
                          <a href="#">contact us</a>
                        </li>
                        <li>
                          <a href="#">terms &amp; conditions</a>
                        </li>
                        <li>
                          <a href="#">returns &amp; exchanges</a>
                        </li>
                        <li>
                          <a href="#">shipping &amp; delivery</a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Quick Link */}
                  <div className="footer-box">
                    <div className="footer-title">
                      <h5>quick link</h5>
                    </div>
                    <div className="footer-contant">
                      <ul>
                        <li>
                          <a href="#">store location</a>
                        </li>
                        <li>
                          <a href="#">my account</a>
                        </li>
                        <li>
                          <a href="#">orders tracking</a>
                        </li>
                        <li>
                          <a href="#">size guide</a>
                        </li>
                        <li>
                          <a href="#">FAQ</a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* CONTACT US */}
                  <div className="footer-box">
                    <div className="footer-title">
                      <h5>CONTACT US</h5>
                    </div>

                    <div className="footer-contant">
                      {contactData.length > 0 ? (
                        <ul className="contact-list">
                          <li>
                            <i
                              className="fa fa-location"
                              style={{ marginRight: '8px' }}
                            ></i>
                            {contactData[0].site_name}
                          </li>

                          <li>
                            <i
                              className="fa fa-envelope-o"
                              style={{ marginRight: '8px' }}
                            ></i>{' '}
                            <strong>Email Us: </strong>
                            <a href={`mailto:${contactData[0].contact_email}`}>
                              {contactData[0].contact_email}
                            </a>
                          </li>

                          <li>
                            <i
                              className="fa fa-phone"
                              style={{ marginRight: '8px' }}
                            ></i>
                            <strong>Call Us: </strong>
                            <a href={`tel:${contactData[0].contact_phone}`}>
                              {contactData[0].contact_phone}
                            </a>
                          </li>

                          <li>
                            <i
                              className="fa fa-fax"
                              style={{ marginRight: '8px' }}
                            ></i>{' '}
                            <strong>Fax: </strong>
                            <a href={`mailto:${contactData[0].fax}`}>
                              {contactData[0].fax}
                            </a>
                          </li>
                        </ul>
                      ) : (
                        <p>No contact data available</p>
                      )}
                    </div>
                  </div>

                  {/* Newsletter */}
                  <div className="footer-box">
                    <div className="footer-title">
                      <h5>newsletter</h5>
                    </div>
                    <div className="footer-contant">
                      <p>
                        It is a long established fact that a reader will be
                        distracted by the readable content.
                      </p>

                      <div className="news-letter">
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="email address"
                          />
                          <span className="input-group-text">go</span>
                        </div>
                      </div>
                      <ul className="sosiyal">
                        {siteSettings?.facebook_url && (
                          <li>
                            <a
                              href={siteSettings.facebook_url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <i className="fa fa-facebook"></i>
                            </a>
                          </li>
                        )}

                        {siteSettings?.twitter_url && (
                          <li>
                            <a
                              href={siteSettings.twitter_url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <i className="fa fa-twitter"></i>
                            </a>
                          </li>
                        )}

                        {siteSettings?.linkeid_url && (
                          <li>
                            <a
                              href={siteSettings.linkeid_url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <i className="fa fa-linkedin"></i>
                            </a>
                          </li>
                        )}

                        {siteSettings?.skype_url && (
                          <li>
                            <a
                              href={siteSettings.skype_url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <i className="fa fa-skype"></i>
                            </a>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sub Footer */}
        <div className="subfooter dark-footer">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <div className="footer-left">
                  <p>
                    2019-20 Copy Right by Themeforest Powered by pixel strap
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="footer-right">
                  <ul className="payment">
                    <li>
                      <a href="#">
                        <img
                          src="/assets/images/layout-1/pay-1.png"
                          alt="pay"
                        />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img
                          src="/assets/images/layout-1/pay-2.png"
                          alt="pay"
                        />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img
                          src="/assets/images/layout-1/pay-3.png"
                          alt="pay"
                        />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img
                          src="/assets/images/layout-1/pay-4.png"
                          alt="pay"
                        />
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <img
                          src="/assets/images/layout-1/pay-5.png"
                          alt="pay"
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* your footer JSX here */}
    </footer>
  )
}

export default Footer
