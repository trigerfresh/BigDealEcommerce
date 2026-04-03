import React from 'react'

const OfferBanner = () => {
  return (
    <section className="deal-banner  deal-banner-inverse">
      <div className="container">
        <div className="row">
          <div className="col-md-12 col-lg-8">
            <div className="deal-banner-containe">
              <h2>save up to 30% to 40% off</h2>
              <h1>omg! just look at the great deals!</h1>{' '}
            </div>
          </div>
          <div className="col-md-12 col-lg-4 ">
            <div className="deal-banner-containe">
              <div className="deal-btn">
                {' '}
                <a
                  href="category-page(left-sidebar).html"
                  className="btn-white"
                >
                  View more
                </a>{' '}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OfferBanner
