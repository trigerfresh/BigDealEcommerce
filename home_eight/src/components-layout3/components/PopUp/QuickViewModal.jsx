import React from "react";

const QuickViewModal = () => {
  const openCart = () => {
    console.log("Add to cart clicked");
  };

  return (
    <>
      {/* Quick-view modal popup start */}
      <div
        className="modal fade bd-example-modal-lg theme-modal"
        id="quick-view"
        tabIndex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div
          className="modal-dialog modal-lg modal-dialog-centered"
          role="document"
        >
          <div className="modal-content quick-view-modal">
            <div className="modal-body">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
              <div className="row">
                <div className="col-lg-6 col-xs-12">
                  <div className="quick-view-img">
                    <img
                      src="/assets/images/layout-1/product/3.jpg"
                      alt=""
                      className="img-fluid bg-img"
                    />
                  </div>
                </div>
                <div className="col-lg-6 rtl-text">
                  <div className="product-right">
                    <div className="pro-group">
                      <h2>reader will be distracted</h2>
                      <ul className="pro-price">
                        <li>$70</li>
                        <li>
                          <span>mrp $140</span>
                        </li>
                        <li>50% off</li>
                      </ul>
                      <div className="revieu-box">
                        <ul>
                          <li>
                            <i className="fa fa-star"></i>
                          </li>
                          <li>
                            <i className="fa fa-star"></i>
                          </li>
                          <li>
                            <i className="fa fa-star"></i>
                          </li>
                          <li>
                            <i className="fa fa-star"></i>
                          </li>
                          <li>
                            <i className="fa fa-star-o"></i>
                          </li>
                        </ul>
                        <a href="review.html">
                          <span>(6 reviews)</span>
                        </a>
                      </div>
                      <ul className="best-seller">
                        <li>{/* SVG icon here */}3 best seller</li>
                        <li>
                          {/* SVG icon here */}
                          44 active view this
                        </li>
                      </ul>
                    </div>

                    <div className="pro-group">
                      <h6 className="product-title">product infomation</h6>
                      <p>
                        Sed ut perspiciatis, unde omnis iste natus error sit
                        voluptatem accusantium doloremque laudantium
                      </p>
                    </div>

                    <div className="pro-group pb-0">
                      <h6 className="product-title size-text">
                        select size
                        <span>
                          <a
                            href="#"
                            data-bs-toggle="modal"
                            data-bs-target="#sizemodal"
                          >
                            size chart
                          </a>
                        </span>
                      </h6>

                      <div
                        className="modal fade"
                        id="sizemodal"
                        tabIndex="-1"
                        role="dialog"
                        aria-labelledby="exampleModalLabel"
                        aria-hidden="true"
                      >
                        <div
                          className="modal-dialog modal-dialog-centered"
                          role="document"
                        >
                          <div className="modal-content">
                            <div className="modal-header">
                              <h5
                                className="modal-title"
                                id="exampleModalLabel"
                              >
                                Sheer Straight Kurta
                              </h5>
                              <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                              ></button>
                            </div>
                            <div className="modal-body">
                              <img
                                src="/assets/images/size-chart.jpg"
                                alt=""
                                className="img-fluid"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="size-box">
                        <ul>
                          <li>
                            <a href="#">s</a>
                          </li>
                          <li>
                            <a href="#">m</a>
                          </li>
                          <li>
                            <a href="#">l</a>
                          </li>
                          <li>
                            <a href="#">xl</a>
                          </li>
                          <li>
                            <a href="#">2xl</a>
                          </li>
                        </ul>
                      </div>

                      <h6 className="product-title">color</h6>
                      <div className="color-selector inline">
                        <ul>
                          <li>
                            <div className="color-1 active"></div>
                          </li>
                          <li>
                            <div className="color-2"></div>
                          </li>
                          <li>
                            <div className="color-3"></div>
                          </li>
                          <li>
                            <div className="color-4"></div>
                          </li>
                          <li>
                            <div className="color-5"></div>
                          </li>
                          <li>
                            <div className="color-6"></div>
                          </li>
                          <li>
                            <div className="color-7"></div>
                          </li>
                        </ul>
                      </div>

                      <h6 className="product-title">quantity</h6>
                      <div className="qty-box">
                        <div className="input-group">
                          <button className="qty-minus"></button>
                          <input
                            className="qty-adj form-control"
                            type="number"
                            // value="1"
                          />
                          <button className="qty-plus"></button>
                        </div>
                      </div>

                      <div className="product-buttons">
                        <a
                          href="#"
                          onClick={openCart}
                          className="btn cart-btn btn-normal tooltip-top"
                          data-tippy-content="Add to cart"
                        >
                          <i className="fa fa-shopping-cart"></i> add to cart
                        </a>
                        <a
                          href="product-page(left-sidebar).html"
                          className="btn btn-normal tooltip-top"
                          data-tippy-content="view detail"
                        >
                          view detail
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
      {/* Quick-view modal popup end */}
    </>
  );
};

export default QuickViewModal;
