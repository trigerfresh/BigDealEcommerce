import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate, Link, useLocation } from "react-router-dom";
import Slider from "react-slick";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

import noImage from "/assets/img/sof.png";
import HeaderWarper from "../components/Header/HeaderWarper";
import Footer from "../components/Header/Footer";

const ChildCategoryProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [qty, setQty] = useState(1);
  const fromCategory = location.state?.fromCategory;

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pendingProduct, setPendingProduct] = useState(null);

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/allproductswithdetails`)
      .then(async (res) => {
        const allProducts = res.data?.data || [];

        // ⭐ Add price to every product
        const productsWithPrice = await Promise.all(
          allProducts.map(async (product) => {
            try {
              const priceRes = await axios.get(
                `${BASE_URL}/admin/get-product-price?productid=${product.productid}`,
              );

              return {
                ...product,
                priceDetails: priceRes.data.findProDetails,
              };
            } catch (err) {
              return product;
            }
          }),
        );
        const productMatch = productsWithPrice.find(
          (item) => String(item._id) === String(id),
        );

        if (productMatch) {
          setProducts([productMatch]);

          const related = productsWithPrice.filter(
            (item) =>
              String(item.childCategoryId?._id || item.childCategoryId) ===
                String(
                  productMatch.childCategoryId?._id ||
                    productMatch.childCategoryId,
                ) && String(item._id) !== String(productMatch._id),
          );

          setRelatedProducts(shuffleArray(related).slice(0, 6));
        }
      })
      .catch((err) => console.log(err));
  }, [id]);
  const getImage = (img) => {
    if (!img || img.trim() === "") return noImage;
    return img.replace(/\\/g, "/");
  };

  const getStorageArray = (key) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      return [];
    }
  };
  /* ADD TO CART */
  const addProductToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find((item) => item._id === product._id);

    if (!exists) {
      cart.push({ ...product, quantity: qty });
      localStorage.setItem("cart", JSON.stringify(cart));
    }

    navigate("/layout3/cart");
  };

  const handleAddToCart = (product) => {
    const cart = getStorageArray("cart");

    const exists = cart.find((item) => item._id === product._id);

    if (exists) {
      alert("Product already in cart 🛒");
      navigate("/layout3/cart");
      return;
    }

    cart.push({ ...product, quantity: qty });

    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Product added to cart 🛒");

    navigate("/layout3/cart");
  };

  /* BUY NOW */
  const handleBuyNow = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      setPendingProduct(product);
      setShowLoginModal(true);
      return;
    }

    let cart = [];
    cart.push({ ...product, quantity: qty });

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/layout3/checkout");
  };
  const addToWishlist = async (product) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const payload = {
        userId: user?._id || null,
        sessionId: !user ? localStorage.getItem("sessionId") : null,
        productId: product._id,
        ipAddress: "",
        location: "",
      };

      const res = await axios.post(`${BASE_URL}/wishlist/add`, payload);

      // ⭐ Update localStorage
      const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      const exists = wishlist.find((item) => item._id === product._id);

      if (!exists) {
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        // ⭐ trigger header update
        window.dispatchEvent(new Event("wishlistUpdated"));
      }

      alert(res.data.message);

      navigate("/layout3/wishlist");
    } catch (error) {
      console.error("Wishlist Error:", error.response?.data || error.message);
      alert("Failed to add wishlist");
    }
  };
  /* LOGIN */
  // const handleWishlist = (product) => {
  //   const wishlist = getStorageArray("wishlist");

  //   const exists = wishlist.find((item) => item._id === product._id);

  //   if (exists) {
  //     alert("Product already in wishlist ❤️");
  //     navigate("/layout3/wishlist");
  //     return;
  //   }

  //   wishlist.push(product);

  //   localStorage.setItem("wishlist", JSON.stringify(wishlist));

  //   window.dispatchEvent(new Event("wishlistUpdated"));

  //   alert("Product added to wishlist ❤️");

  //   navigate("/layout3/wishlist");
  // }; /* WISHLIST */
  const handleLogin = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/password/login`, {
        email,
        password,
      });

      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // ⭐ attach session to user
      const sessionId = localStorage.getItem("sessionId");

      if (sessionId) {
        await axios.post(
          `${BASE_URL}/session/create-session`,
          {},
          {
            headers: {
              "session-id": sessionId,
              Authorization: `Bearer ${token}`,
            },
          },
        );
      }

      setShowLoginModal(false);

      if (pendingProduct) {
        addProductToCart(pendingProduct);
        setPendingProduct(null);
      }
    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return (
    <>
      <HeaderWarper />

      <div style={{ padding: "40px", background: "#f8f8f8" }}>
        {/* BREADCRUMB */}
        <div style={breadcrumbWrapper}>
          <Link to="/layout3" style={breadcrumbLink}>
            Home
          </Link>

          {fromCategory ? (
            <>
              <span style={breadcrumbSeparator}> &gt; </span>
              <Link
                to={`/layout3/category/:primaryCategoryId`}
                style={breadcrumbLink}
              >
                Category
              </Link>

              <span style={breadcrumbSeparator}> &gt; </span>
              <Link
                to={`/layout3/category/:primaryCategoryId/:categoryId`}
                style={breadcrumbLink}
              >
                Sub Categories
              </Link>

              <span style={breadcrumbSeparator}> &gt; </span>
              <Link
                to={`/layout3/subcategory/:subCategoryId`}
                style={breadcrumbLink}
              >
                Child Categories
              </Link>

              <span style={breadcrumbSeparator}> &gt; </span>
              <Link to={`/layout3/child-category/:id`} style={breadcrumbLink}>
                Products
              </Link>
            </>
          ) : (
            <>
              <span style={breadcrumbSeparator}> &gt; </span>
              <Link to="/layout3/products" style={breadcrumbLink}>
                Products
              </Link>
            </>
          )}

          <span style={breadcrumbSeparator}> &gt; </span>
          <span style={{ fontWeight: "600" }}>Product Details</span>
        </div>

        {products.map((product) => {
          const discountPercent = product.priceDetails?.mrpPrice
            ? Math.round(
                ((product.priceDetails.mrpPrice -
                  product.priceDetails.salePrice) /
                  product.priceDetails.mrpPrice) *
                  100,
              )
            : 0;

          return (
            <div key={product._id}>
              {/* PRODUCT DETAILS */}
              <div
                style={{
                  display: "flex",
                  gap: "50px",
                  background: "#fff",
                  padding: "40px",
                  borderRadius: "10px",
                  maxWidth: "1200px",
                  margin: "auto",
                }}
              >
                {/* IMAGE */}
                <div style={{ flex: 1 }}>
                  {discountPercent > 0 && (
                    <div
                      style={{
                        position: "absolute",
                        background: "red",
                        color: "#fff",
                        padding: "5px 10px",
                        borderRadius: "5px",
                      }}
                    >
                      {discountPercent}% OFF
                    </div>
                  )}

                  <img
                    src={getImage(product.image1)}
                    alt={product.itemName}
                    style={{ width: "100%", maxWidth: "400px" }}
                    onError={(e) => {
                      e.target.src = noImage;
                    }}
                  />
                </div>

                {/* DETAILS */}
                <div style={{ flex: 1 }}>
                  <h2>{product.itemName}</h2>

                  <p>{product.productDescription}</p>

                  <div style={{ marginTop: "15px", width: "300px" }}>
                    {/* Row 1 */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "22px", // control space here
                        color: "black",
                      }}
                    >
                      {/* Sale Price */}
                      <span
                        style={{
                          fontSize: "22px",
                          fontWeight: "600",
                        }}
                      >
                        ₹{product.priceDetails?.salePrice ?? 0}
                      </span>

                      {/* MRP */}
                      <span
                        style={{
                          textDecoration: "line-through",
                          color: "#888",
                          fontWeight: "600",
                          fontSize: "18px",
                        }}
                      >
                        ₹{product.priceDetails?.mrpPrice ?? 0}
                      </span>
                    </div>

                    {/* Row 2 */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "5px",
                      }}
                    >
                      <div style={{ color: "#f5a623", fontSize: "16px" }}>
                        ⭐⭐⭐⭐☆
                      </div>
                    </div>
                  </div>

                  {/* STOCK */}
                  {product.stock === 0 ? (
                    <p style={{ color: "red", fontWeight: "bold" }}>
                      Out of Stock
                    </p>
                  ) : (
                    <>
                      {/* QUANTITY */}
                      <div style={{ marginTop: "20px" }}>
                        <label>Quantity:</label>

                        <input
                          type="number"
                          min="1"
                          max={product.stock}
                          value={qty}
                          onChange={(e) => setQty(Number(e.target.value))}
                          style={{
                            width: "70px",
                            marginLeft: "10px",
                            padding: "5px",
                          }}
                        />

                        <span style={{ marginLeft: "10px", color: "#777" }}>
                          {product.stock}
                          <span style={{ color: "green" }}>In Stock</span>
                        </span>
                      </div>

                      {/* BUTTONS */}
                      <div style={{ marginTop: "20px" }}>
                        <button
                          className="btn btn-primary me-2"
                          onClick={() => handleAddToCart(product)}
                          style={{ fontSize: "20px" }}
                        >
                          🛒
                          {/* Add to Cart */}
                        </button>

                        <button
                          className="btn btn-success me-2"
                          onClick={() => handleBuyNow(product)}
                          style={{ fontSize: "20px" }}
                        >
                          ⚡{/* Buy Now */}
                        </button>
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => addToWishlist(product)}
                          style={{ fontSize: "20px" }}
                        >
                          ❤️
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* RELATED PRODUCTS */}
              {relatedProducts.length > 0 && (
                <div
                  style={{
                    marginTop: "60px",
                    maxWidth: "1200px",
                    margin: "auto",
                    padding: "30px",
                  }}
                >
                  <h3>Related Products</h3>

                  <Slider
                    dots={false}
                    infinite={true}
                    slidesToShow={3}
                    autoplay
                  >
                    {relatedProducts.map((rel) => (
                      <div
                        key={rel._id}
                        style={{ padding: "10px" }}
                        onClick={() =>
                          navigate(`/layout3/child-category/${rel._id}`)
                        }
                      >
                        <div className="card">
                          <img
                            src={getImage(rel.image1)}
                            className="card-img-top"
                            style={{ height: "200px", objectFit: "cover" }}
                            onError={(e) => {
                              e.target.src = noImage;
                            }}
                          />

                          <div className="card-body">
                            <h6>{rel.itemName}</h6>
                            <p>₹{rel.priceDetails?.salePrice ?? 0}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Slider>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <>
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Login Required</h5>

                  <button
                    className="btn-close"
                    onClick={() => setShowLoginModal(false)}
                  ></button>
                </div>

                <div className="modal-body">
                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    className="btn btn-primary w-100"
                    onClick={handleLogin}
                  >
                    Login
                  </button>

                  <p style={{ marginTop: "10px", textAlign: "center" }}>
                    Don't have an account?{" "}
                    <Link to="/layout3/register">Register</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-backdrop fade show"></div>
        </>
      )}

      <Footer />
    </>
  );
};

const breadcrumbWrapper = {
  fontSize: "14px",
  color: "#666",
  padding: "15px 20px",
  display: "flex",
  justifyContent: "flex-end",
  backgroundColor: "#fff",
};

const breadcrumbLink = {
  textDecoration: "none",
  color: "#007bff",
};

const breadcrumbSeparator = {
  margin: "0 5px",
};

export default ChildCategoryProducts;
