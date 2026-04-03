import React from "react";

const EditProductModal = () => {
  return (
    <>
      {/* Edit product modal start */}
      <div
        className="modal fade bd-example-modal-lg theme-modal pro-edit-modal"
        id="edit-product"
        tabIndex="-1"
        role="dialog"
        aria-hidden="true"
      >
        <div
          className="modal-dialog modal-lg modal-dialog-centered"
          role="document"
        >
          <div className="modal-content">
            <div className="modal-body">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>

              <div className="pro-group">
                <div className="product-img">
                  <div className="media">
                    <div className="img-wraper">
                      <a href="product-page(left-sidebar).html">
                        <img
                          src="/assets/images/layout-2/product/1.jpg"
                          alt=""
                        />
                      </a>
                    </div>
                    <div className="media-body">
                      <a href="product-page(left-sidebar).html">
                        <h3>redmi not 3</h3>
                      </a>
                      <h6>
                        $80<span>$120</span>
                      </h6>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pro-group">
                <h6 className="product-title">Select Size</h6>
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
              </div>

              <div className="pro-group">
                <h6 className="product-title">Select color</h6>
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
              </div>

              <div className="pro-group">
                <h6 className="product-title">Quantity</h6>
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
              </div>

              <div className="pro-group mb-0">
                <div className="modal-btn">
                  <a href="cart.html" className="btn btn-solid btn-sm">
                    add to cart
                  </a>
                  <a
                    href="product-page(left-sidebar).html"
                    className="btn btn-solid btn-sm"
                  >
                    more detail
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Edit product modal end */}
    </>
  );
};

export default EditProductModal;
