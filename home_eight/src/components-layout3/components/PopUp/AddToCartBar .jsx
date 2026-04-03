import React, { useEffect, useState } from "react";

const CartBar = ({ closeSidebar }) => {
  const [items, setItems] = useState([]);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setItems(storedCart);
  }, []);
  // Increase Quantity
  const increaseQty = (id) => {
    const updated = items.map((item) =>
      item._id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item,
    );

    setItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };
  // Decrease Quantity
  const decreaseQty = (id) => {
    const updated = items.map((item) =>
      item._id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item,
    );

    setItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // Remove Item
  const removeItem = (id) => {
    const updated = items.filter((item) => item._id !== id);
    setItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // Subtotal Calculation
  // const subtotal = items.reduce(
  //   (total, item) => total + item.price * item.qty,
  //   0,
  // );
  const subtotal = items.reduce(
    (total, item) =>
      total +
      (item.priceDetails?.salePrice || item.price || 0) * (item.quantity || 1),
    0,
  );
  return (
    <>
      <style>
        {`
        .custom-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
        }

        .custom-modal {
          background: #fff;
          padding: 25px;
          width: 350px;
          border-radius: 10px;
          text-align: center;
          position: relative;
        }
        `}
      </style>
      <div id="cart_side" className="add_to_cart left open-side">
        <a
          href="#"
          className="overlay"
          onClick={(e) => {
            e.preventDefault();
            closeSidebar();
          }}
        ></a>
        <div className="cart-inner">
          <div className="cart_top">
            <h3>My Cart</h3>
          </div>

          <div className="cart_media">
            <ul className="cart_product">
              {items.map((item) => (
                <li key={item._id}>
                  <div className="media">
                    <img
                      src={item.image1 || "/assets/img/sof.png"}
                      alt={item.itemName}
                      style={{
                        width: "80px",
                        height: "80px",
                        objectFit: "contain",
                        borderRadius: "8px",
                      }}
                      onError={(e) => (e.target.src = "/assets/img/sof.png")}
                    />

                    <div className="media-body">
                      <h4>{item.itemName}</h4>
                      <div style={{ display: "flex", gap: "20px" }}>
                        <h6>
                          ₹{item.priceDetails?.salePrice || item.price || 0}
                        </h6>{" "}
                        <h6
                          style={{
                            textDecoration: "line-through",
                            color: "#615e5e",
                          }}
                        >
                          ₹{item.priceDetails?.mrpPrice || item.price || 0}
                        </h6>
                      </div>
                      <div className="addit-box">
                        {/* Quantity */}
                        <div className="qty-box">
                          <div className="input-group">
                            <button
                              onClick={() => decreaseQty(item._id)}
                            ></button>

                            <input
                              className="qty-adj form-control"
                              type="number"
                              value={item.quantity}
                              readOnly
                              style={{ width: "40px", textAlign: "center" }}
                            />

                            <button
                              onClick={() => increaseQty(item._id)}
                            ></button>
                          </div>
                        </div>
                        {/* Actions */}
                        <div
                          className="pro-add"
                          style={{ display: "flex", gap: "10px" }}
                        >
                          {/* Edit */}
                          <button
                            onClick={() => {
                              setSelectedItem(item);
                              setShowEditModal(true);
                            }}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                            }}
                          >
                            ✏
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => removeItem(item._id)}
                            style={{
                              background: "none",
                              border: "none",
                              cursor: "pointer",
                            }}
                          >
                            🗑
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="cart_total">
              <li>
                Subtotal : <span>${subtotal}.00</span>
              </li>
              <li>
                Shipping <span>Free</span>
              </li>
              <li>
                Taxes <span>$0.00</span>
              </li>
              <li>
                <div className="total">
                  Total <span>${subtotal}.00</span>
                </div>
              </li>
              <li style={{ marginTop: "15px" }}>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: "#1e66d0",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      closeSidebar();
                      window.location.href = "/layout3/cart";
                    }}
                  >
                    View Cart
                  </button>

                  <button
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: "#28a745",
                      color: "#fff",
                      border: "none",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      closeSidebar();
                      window.location.href = "/layout3/checkout";
                    }}
                  >
                    Checkout
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      {showEditModal && selectedItem && (
        <div
          className="custom-modal-overlay"
          onClick={() => setShowEditModal(false)}
        >
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowEditModal(false)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              ✖
            </button>

            {showEditModal && selectedItem && (
              <div
                className="custom-modal-overlay"
                onClick={() => setShowEditModal(false)}
              >
                <div
                  className="custom-modal"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setShowEditModal(false)}
                    style={{
                      position: "absolute",
                      top: "10px",
                      right: "10px",
                      border: "none",
                      background: "none",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    ✖
                  </button>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "20px",
                    }}
                  >
                    {/* LEFT SIDE IMAGE */}
                    <img
                      src={selectedItem.image1 || "/assets/img/sof.png"}
                      alt={selectedItem.itemName}
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "contain",
                        borderRadius: "8px",
                      }}
                      onError={(e) => (e.target.src = "/assets/img/sof.png")}
                    />
                    {/* RIGHT SIDE DETAILS */}
                    <div>
                      <h4 style={{ marginBottom: "10px" }}>
                        {selectedItem.itemName}
                      </h4>

                      <p style={{ margin: "5px 0" }}>
                        Price: ₹
                        {selectedItem.priceDetails?.salePrice ||
                          selectedItem.price ||
                          0}
                      </p>

                      <p style={{ margin: "5px 0" }}>
                        Price: ₹
                        {selectedItem.priceDetails?.mrpPrice ||
                          selectedItem.price ||
                          0}
                      </p>
                      <p style={{ margin: "5px 0" }}>
                        Quantity: {selectedItem.quantity || 1}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
{
  /* Modal Styles */
}
<style>
  {`
        .custom-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.custom-modal {
  background: #fff;
  padding: 25px;
  width: 400px;
  border-radius: 10px;
  position: relative;
}
        `}
</style>;
export default CartBar;
