import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Footer = () => {
  const [contactData, setContactData] = useState([])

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
  return (
    <>
      <footer>
        <div className="footer1">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="footer-main">
                  <div className="footer-box">
                    <div className="footer-title mobile-title">
                      <h5>about</h5>
                    </div>
                    <div className="footer-contant">
                      <div className="footer-logo">
                        <a href="#">
                          <img
                            src="../assets/images/cosmetic/logo.png"
                            className="img-fluid"
                            alt="logo"
                          />
                        </a>
                      </div>
                      <p>
                        Contrary to popular belief, Lorem Ipsum is not simply
                        random text. It has roots in a piece of classNameical
                        Latin literature from 45 BC.
                      </p>
                      <ul className="paymant">
                        <li>
                          <a href="#">
                            <img
                              src="../assets/images/layout-1/pay/1.png"
                              className="img-fluid"
                              alt="pay"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <img
                              src="../assets/images/layout-1/pay/2.png"
                              className="img-fluid"
                              alt="pay"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <img
                              src="../assets/images/layout-1/pay/3.png"
                              className="img-fluid"
                              alt="pay"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <img
                              src="../assets/images/layout-1/pay/4.png"
                              className="img-fluid"
                              alt="pay"
                            />
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <img
                              src="../assets/images/layout-1/pay/5.png"
                              className="img-fluid"
                              alt="pay"
                            />
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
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
                  <div className="footer-box">
                    <div className="footer-title">
                      <h5>contact us</h5>
                    </div>
                    <div className="footer-contant">
                      <ul className="contact-list">
                        <li>
                          <i className="fa fa-map-marker"></i>
                          {contactData[0]?.site_name}
                        </li>
                        <li>
                          <i className="fa fa-phone"></i>call us:{' '}
                          <span>{contactData[0]?.contact_phone}</span>
                        </li>
                        <li>
                          <i className="fa fa-envelope-o"></i>email us:
                          {contactData[0]?.contact_email}
                        </li>
                        <li>
                          <i className="fa fa-fax"></i>fax{' '}
                          <span>{contactData[0]?.fax}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="footer-box">
                    <div className="footer-title">
                      <h5>newsletter</h5>
                    </div>
                    <div className="footer-contant">
                      <div className="newsletter-second">
                        <div className="form-group">
                          <div className="input-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="enter full name"
                            />
                            <span className="input-group-text">
                              <i
                                className="fa fa-user-o"
                                aria-hidden="true"
                              ></i>
                            </span>
                          </div>
                        </div>
                        <div className="form-group ">
                          <div className="input-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="enter email address"
                            />
                            <span className="input-group-text">
                              <i
                                className="fa fa-envelope-o"
                                aria-hidden="true"
                              ></i>{' '}
                            </span>
                          </div>
                        </div>
                        <div className="form-group mb-0">
                          <a href="#" className="btn btn-solid btn-sm">
                            submit now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="subfooter dark-footer ">
          <div className="container">
            <div className="row">
              <div className="col-xl-6 col-md-8 col-sm-12">
                <div className="footer-left">
                  <p>
                    2019-20 Copy Right by Themeforest Powered by pixel strap
                  </p>
                </div>
              </div>
              <div className="col-xl-6 col-md-4 col-sm-12">
                <div className="footer-right">
                  <ul className="sosiyal">
                    <li>
                      <a href="#">
                        <i className="fa fa-facebook"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-google-plus"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-rss"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
