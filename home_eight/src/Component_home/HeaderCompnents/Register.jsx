import React from 'react'

const Register = () => {
  return (
    <section className="login-page section-big-py-space b-g-light">
      <div className="custom-container">
        <div className="row">
          <div className="col-lg-4 offset-lg-4">
            <div className="theme-card">
              <h3 className="text-center">Create account</h3>
              <form className="theme-form">
                <div className="row g-3">
                  <div className="col-md-12 form-group">
                    <label for="email">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="fname"
                      placeholder="First Name"
                      required=""
                    />
                  </div>
                  <div className="col-md-12 form-group">
                    <label for="review">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="lname"
                      placeholder="Last Name"
                      required=""
                    />
                  </div>
                </div>
                <div className="row g-3">
                  <div className="col-md-12 form-group">
                    <label>email</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Email"
                      required=""
                    />
                  </div>
                  <div className="col-md-12 form-group">
                    <label>Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter your password"
                      required=""
                    />
                  </div>
                  <div className="col-md-12 form-group">
                    <a href="#" className="btn btn-normal">
                      create Account
                    </a>
                  </div>
                </div>
                <div className="row g-3">
                  <div className="col-md-12 ">
                    <p>
                      Have you already account?{' '}
                      <a href="login.html" className="txt-default">
                        click
                      </a>{' '}
                      here to &nbsp;
                      <a href="login.html" className="txt-default">
                        Login
                      </a>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Register
