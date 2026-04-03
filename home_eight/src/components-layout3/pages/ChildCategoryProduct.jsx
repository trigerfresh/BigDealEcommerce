import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Slider from "react-slick";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
import noImage from "/assets/img/sof.png";
import HeaderWarper from "../components/Header/HeaderWarper";
import Footer from "../components/Header/Footer";

const ChildCategoryProducts = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);

  // 🔹 Shuffle helper
  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/allproductswithdetails`)
      .then((res) => {
        const allProducts = res.data?.data || [];

        // 1️⃣ Check if this is a product page
        const productMatch = allProducts.find(
          (item) => String(item._id) === String(id),
        );

        if (productMatch) {
          // ✅ Product page
          setProducts([productMatch]);

          const related = allProducts.filter(
            (item) =>
              String(item.childCategoryId?._id || item.childCategoryId) ===
                String(
                  productMatch.childCategoryId?._id ||
                    productMatch.childCategoryId,
                ) && String(item._id) !== String(productMatch._id),
          );

          setRelatedProducts(shuffleArray(related).slice(0, 6));
        } else {
          // 2️⃣ Otherwise → Category page
          const filtered = allProducts.filter(
            (item) =>
              String(item.childCategoryId?._id || item.childCategoryId) ===
              String(id),
          );

          setProducts(shuffleArray(allProducts.slice(0, 1)));
          setRelatedProducts(shuffleArray(allProducts).slice(0, 6));
        }
      })
      .catch((err) => console.error(err));
  }, [id]);

  const getImage = (img) => {
    if (!img || img.trim() === "") return noImage;
    return img.replace(/\\/g, "/");
  };

  // Cart, Wishlist, Buy Now logic
  const handleAddToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first!");
      navigate("/layout3/login");
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = cart.find((item) => item._id === product._id);

    if (!exists) {
      cart.push({ ...product, quantity: product.selectedQty || 1 });
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Product added to cart");
    } else {
      alert("Product already in cart");
    }
  };

  const handleWishlist = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first!");
      navigate("/layout3/login");
      return;
    }

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const exists = wishlist.find((item) => item._id === product._id);

    if (!exists) {
      wishlist.push(product);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      alert("Added to wishlist");
    } else {
      alert("Already in wishlist");
    }
  };

  const handleBuyNow = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first!");
      navigate("/layout3/login");
      return;
    }

    localStorage.setItem("buyNowItem", JSON.stringify(product));
    navigate("/layout3/checkout");
  };

  return (
    <>
      <HeaderWarper />
      <div style={{ padding: "40px", background: "#f8f8f8" }}>
        {products.length > 0 ? (
          products.map((product) => {
            const discountPercent = product.mrp
              ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
              : 0;

            return (
              <div key={product._id}>
                <div
                  style={{
                    display: "flex",
                    gap: "50px",
                    background: "#fff",
                    padding: "40px",
                    borderRadius: "10px",
                    maxWidth: "1200px",
                    margin: "auto",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                  }}
                >
                  {/* LEFT IMAGE */}
                  <div style={{ flex: 1, position: "relative" }}>
                    {discountPercent > 0 && (
                      <div
                        style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          background: "red",
                          color: "#fff",
                          padding: "6px 12px",
                          borderRadius: "6px",
                          fontWeight: "bold",
                        }}
                      >
                        {discountPercent}% OFF
                      </div>
                    )}

                    <img
                      src={getImage(product.image1)}
                      alt={product.itemName}
                      style={{
                        width: "100%",
                        maxWidth: "450px",
                        borderRadius: "10px",
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = noImage;
                      }}
                    />
                  </div>

                  {/* RIGHT DETAILS */}
                  <div style={{ flex: 1 }}>
                    <h2>{product.itemName}</h2>
                    <p style={{ color: "#666", marginBottom: "20px" }}>
                      {product.productDescription}
                    </p>

                    <div style={{ marginBottom: "20px" }}>
                      <span
                        style={{
                          fontSize: "28px",
                          fontWeight: "bold",
                          marginRight: "15px",
                        }}
                      >
                        ₹{product.price}
                      </span>
                      {product.mrp && (
                        <span
                          style={{
                            textDecoration: "line-through",
                            color: "#999",
                          }}
                        >
                          ₹{product.mrp}
                        </span>
                      )}
                    </div>

                    {/* QUANTITY + BUTTONS */}
                    {product.expired ? (
                      <p
                        style={{
                          color: "red",
                          fontWeight: "600",
                          textAlign: "center",
                          marginBottom: "15px",
                        }}
                      >
                        Expired
                      </p>
                    ) : (
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          gap: "5px",
                          marginBottom: "15px",
                        }}
                      >
                        <label style={{ fontWeight: "600" }}>Quantity:</label>
                        <div
                          style={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                          }}
                        >
                          <select
                            value={product.selectedQty || 1}
                            onChange={(e) => {
                              const qty = parseInt(e.target.value);
                              setProducts((prev) =>
                                prev.map((p) =>
                                  p._id === product._id
                                    ? { ...p, selectedQty: qty }
                                    : p,
                                ),
                              );
                            }}
                            style={{
                              padding: "8px 12px",
                              borderRadius: "5px",
                              border: "1px solid #ccc",
                              minWidth: "60px",
                              textAlign: "center",
                            }}
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <option key={n} value={n}>
                                {n}
                              </option>
                            ))}
                          </select>

                          <button
                            onClick={() => handleAddToCart(product)}
                            style={{
                              background: "#1e66d0",
                              color: "#fff",
                              border: "none",
                              padding: "8px 15px",
                              borderRadius: "6px",
                              cursor: "pointer",
                            }}
                          >
                            Add To Cart
                          </button>

                          <button
                            onClick={() => handleWishlist(product)}
                            style={{
                              background: "#fff",
                              border: "1px solid #ccc",
                              padding: "8px 15px",
                              borderRadius: "6px",
                              cursor: "pointer",
                            }}
                          >
                            Wishlist
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* RELATED PRODUCTS */}
                {relatedProducts.length > 0 && (
                  <div
                    style={{
                      marginTop: "70px",
                      maxWidth: "1200px",
                      marginLeft: "auto",
                      marginRight: "auto",
                    }}
                  >
                    <h2 style={{ marginBottom: "30px" }}>Related Products</h2>
                    <Slider
                      dots={false}
                      infinite={relatedProducts.length > 3}
                      speed={500}
                      slidesToShow={3}
                      slidesToScroll={1}
                      autoplay={true}
                      autoplaySpeed={800}
                      responsive={[
                        { breakpoint: 1024, settings: { slidesToShow: 3 } },
                        { breakpoint: 768, settings: { slidesToShow: 2 } },
                        { breakpoint: 480, settings: { slidesToShow: 1 } },
                      ]}
                    >
                      {relatedProducts.map((rel) => (
                        <div
                          key={rel._id}
                          style={{ padding: "10px", cursor: "pointer" }}
                          onClick={() =>
                            navigate(
                              `/child-category/${rel.childCategoryId?._id}`,
                            )
                          }
                        >
                          <div
                            style={{
                              background: "#fff",
                              borderRadius: "10px",
                              padding: "15px",
                              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                              height: "100%",
                              display: "flex",
                              flexDirection: "column",
                            }}
                          >
                            <img
                              src={getImage(rel.image1)}
                              alt={rel.itemName}
                              style={{
                                width: "100%",
                                height: "180px",
                                objectFit: "cover",
                                borderRadius: "8px",
                                marginBottom: "10px",
                              }}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = noImage;
                              }}
                            />
                            <h4 style={{ fontSize: "16px" }}>{rel.itemName}</h4>
                            <p style={{ fontWeight: "bold" }}>₹ {rel.price}</p>
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <p style={{ textAlign: "center" }}>No product found</p>
        )}
      </div>
      <Footer />
    </>
  );
};

export default ChildCategoryProducts;
