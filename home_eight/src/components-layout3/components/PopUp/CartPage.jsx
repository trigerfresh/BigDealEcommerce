import React, { useEffect, useState } from "react";
import HeaderWarper from "../Header/HeaderWarper";
import Footer from "../Header/Footer";
import { Link, useNavigate } from "react-router-dom";

const CartPage = () => {
  const [items, setItems] = useState([]);
  const [editItemId, setEditItemId] = useState(null);
  const [editQuantity, setEditQuantity] = useState(1);
  const navigate = useNavigate();

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setItems(storedCart);
  }, []);

  // Total price calculation
  const total = items.reduce(
    (sum, item) =>
      sum +
      (item.priceDetails?.salePrice || item.price || 0) * (item.quantity || 1),
    0,
  );

  const handleEdit = (item) => {
    setEditItemId(item._id);
    setEditQuantity(item.quantity || 1);
  };

  const handleSave = (id) => {
    const updatedCart = items.map((item) =>
      item._id === id ? { ...item, quantity: editQuantity } : item,
    );

    setItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setEditItemId(null);
  };

  // Remove item
  const handleRemove = (id) => {
    const confirmDelete = window.confirm(
      "Do you really want to remove this item from the cart?",
    );

    if (confirmDelete) {
      const updatedCart = items.filter((item) => item._id !== id);
      setItems(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    }
  };

  // Get product image safely
  const getImage = (item) => {
    return (
      item.image1 ||
      item.image ||
      (item.images && item.images[0]) ||
      "/assets/img/sof.png"
    );
  };

  return (
    <>
      <HeaderWarper />

      <div
        style={{
          padding: "20px 40px",
          background: "#f8f8f8",
          minHeight: "100vh",
          position: "relative",
        }}
      >
        {/* Breadcrumb */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "40px",
            fontSize: "15px",
            color: "#666",
          }}
        >
          <Link
            to="/layout3"
            style={{ color: "#007bff", textDecoration: "none" }}
          >
            Home
          </Link>
          <span style={{ margin: "0 5px" }}> &gt; </span>
          <span style={{ fontWeight: "600" }}>My Cart</span>
        </div>

        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>My Cart</h2>

        {items.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "18px" }}>
            Your cart is empty
          </p>
        ) : (
          <div
            style={{
              maxWidth: "1000px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "3fr 1fr",
              gap: "20px",
            }}
          >
            {/* Cart Items */}
            <div>
              {items.map((item) => (
                <div
                  key={item._id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    padding: "15px",
                    background: "#fff",
                    borderRadius: "10px",
                    marginBottom: "15px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  }}
                >
                  {/* Product Image */}
                  <img
                    src={getImage(item)}
                    alt={item.itemName}
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "contain",
                      borderRadius: "8px",
                    }}
                    onError={(e) => {
                      e.target.src = "/assets/img/sof.png";
                    }}
                  />

                  {/* Product Info */}
                  <div style={{ flex: 1 }}>
                    <h4 style={{ marginBottom: "5px" }}>{item.itemName}</h4>

                    {/* Price */}
                    <p style={{ margin: "0 0 5px 0", color: "#666" }}>
                      Price:{" "}
                      <strong>
                        ₹{item.priceDetails?.salePrice || item.price || 0}
                      </strong>{" "}
                      {item.mrp && (
                        <span
                          style={{
                            textDecoration: "line-through",
                            marginLeft: "10px",
                            color: "green",
                          }}
                        >
                          ₹{item.mrp}
                        </span>
                      )}
                    </p>

                    {/* Quantity */}
                    {/* <p style={{ margin: 0, color: "#666" }}>
                      Quantity: <strong>{item.quantity || 1}</strong>
                    </p> */}

                    {editItemId === item._id ? (
                      <div>
                        <input
                          type="number"
                          value={editQuantity}
                          min="1"
                          onChange={(e) =>
                            setEditQuantity(Number(e.target.value))
                          }
                          style={{ width: "60px", marginRight: "10px" }}
                        />
                        <button
                          onClick={() => handleSave(item._id)}
                          style={{
                            padding: "4px 8px",
                            background: "#28a745",
                            color: "#fff",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer",
                          }}
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <p style={{ margin: 0, color: "#666" }}>
                        Quantity: <strong>{item.quantity || 1}</strong>
                      </p>
                    )}
                  </div>

                  {/* Price Total + Remove */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "10px",
                    }}
                  >
                    {/* <div
                      style={{
                        fontWeight: "bold",
                        fontSize: "18px",
                      }}
                    >
                      ₹{(item.price || 0) * (item.quantity || 1)}
                    </div> */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                        gap: "10px",
                      }}
                    >
                      {editItemId === item._id ? null : (
                        <button
                          onClick={() => handleEdit(item)}
                          style={{
                            padding: "5px 10px",
                            backgroundColor: "#ffa500",
                            color: "#fff",
                            border: "none",
                            borderRadius: "5px",
                            cursor: "pointer",
                            fontSize: "14px",
                          }}
                        >
                          Edit
                        </button>
                      )}

                      <button
                        onClick={() => handleRemove(item._id)}
                        style={{
                          padding: "5px 10px",
                          backgroundColor: "#ff4d4f",
                          color: "#fff",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontSize: "14px",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div
              style={{
                padding: "20px",
                background: "#fff",
                borderRadius: "10px",
                height: "fit-content",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <h3 style={{ margin: 0 }}>Order Summary</h3>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>Total Items:</span>
                <span>{items.length}</span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: "bold",
                  fontSize: "20px",
                }}
              >
                <span>Total Price:</span>
                <span>₹{total}</span>
              </div>

              <button
                style={{
                  padding: "12px",
                  background: "#1e66d0",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
                onClick={() => navigate("/layout3/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default CartPage;
