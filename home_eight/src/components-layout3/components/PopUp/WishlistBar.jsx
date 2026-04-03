import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
import noImage from "/assets/img/sof.png";

const WishlistBar = ({ closeSidebar }) => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  // Fetch wishlist only if logged in
  const fetchWishlist = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const sessionId = localStorage.getItem("sessionId");

      // ❌ Not logged in → empty wishlist
      if (!user && !sessionId) {
        setItems([]);
        return;
      }

      let params = {};
      if (user && user._id) params.userId = user._id;
      else if (sessionId) params.sessionId = sessionId;

      const res = await axios.get(`${BASE_URL}/wishlist/list`, { params });

      let products = res.data.data || [];

      products = products.filter((item) => item.productId);

      products = products.sort(() => 0.5 - Math.random());

      products = products.slice(0, 4);

      setItems(products);
    } catch (error) {
      console.log("Wishlist sidebar error:", error);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Remove item
  const removeItem = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/wishlist/remove/${id}`);
      fetchWishlist();
    } catch (error) {
      console.log(error);
    }
  };

  const getImage = (img) => {
    if (!img || img.trim() === "") return noImage;
    return img.replace(/\\/g, "/");
  };

  const handleViewWishlist = () => {
    const user = localStorage.getItem("user");

    if (user) {
      navigate("/layout3/wishlist");
    } else {
      alert("Please login to view your wishlist");
      navigate("/login");
    }

    closeSidebar();
  };

  return (
    <div id="wishlist_side" className="add_to_cart right open-side">
      <a
        href="#"
        className="overlay"
        onClick={(e) => {
          e.preventDefault();
          closeSidebar();
        }}
      ></a>

      <div className="cart-inner">
        {/* Header */}
        <div className="cart_top">
          <h3>My Wishlist</h3>

          <div className="close-cart">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                closeSidebar();
              }}
            >
              <i className="fa fa-times"></i>
            </a>
          </div>
        </div>

        <div className="cart_media">
          {/* Products */}
          <ul className="cart_product">
            {items.length === 0 ? (
              <p style={{ padding: "20px" }}>Wishlist is empty</p>
            ) : (
              items.map((item) => (
                <li key={item._id}>
                  <div className="media">
                    <img
                      src={getImage(item.productId?.image1)}
                      alt={item.productId?.itemName}
                      className="wishlist-img"
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "contain",
                        background: "#f5f5f5",
                        padding: "5px",
                        borderRadius: "6px",
                      }}
                      onError={(e) => (e.target.src = noImage)}
                    />

                    <div className="media-body">
                      <h4>{item.productId?.itemName}</h4>

                      <button
                        onClick={() => removeItem(item._id)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "red",
                        }}
                      >
                        <i className="fa fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>

          {/* Button */}
          <ul className="cart_total">
            <li>
              <div className="buttons">
                <button
                  className="btn btn-solid btn-block btn-md"
                  onClick={handleViewWishlist}
                >
                  View Wishlist
                </button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WishlistBar;
