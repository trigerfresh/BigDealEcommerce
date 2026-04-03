import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const MyAccountBar = ({ closeSidebar }) => {
  const navigate = useNavigate();
  const [showDetails, setShowDetails] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/layout3/login");
  };
  const firstInitial = user?.fullname
    ? user.fullname.charAt(0).toUpperCase()
    : "";
  return (
    <div id="myAccount" className="add_to_cart right account-bar open-side">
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
          <h3>My Account</h3>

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

        {user ? (
          <div className="p-3">
            {/* BASIC INFO */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              {/* Circle Avatar */}
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  backgroundColor: "#007bff",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "600",
                  fontSize: "18px",
                }}
              >
                {firstInitial}
              </div>

              {/* Name & Email Column */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <h5 style={{ margin: 0 }}>{user.fullname}</h5>
                <span style={{ fontSize: "13px", color: "#666" }}>
                  {user.email}
                </span>
              </div>
            </div>
            {/* EXTRA DETAILS */}
            {showDetails && (
              <div style={{ marginTop: "10px" }}>
                <p>
                  <strong>Phone:</strong> {user.phone}
                </p>
                <p>
                  <strong>Address:</strong> {user.address}
                </p>
                <p>
                  <strong>City:</strong> {user.city}
                </p>
                <p>
                  <strong>Pincode:</strong> {user.pincode}
                </p>
                <p>
                  <strong>Role:</strong> {user.role}
                </p>
                <p>
                  <strong>Company ID:</strong> {user.companyId}
                </p>

                {user.img && (
                  <img
                    src={`${user.img}`}
                    alt="profile"
                    style={{
                      width: "80px",
                      borderRadius: "50%",
                      marginTop: "10px",
                    }}
                  />
                )}
              </div>
            )}

            {/* BUTTON TO SHOW DETAILS */}
            <button
              className="btn btn-primary w-100 mb-2"
              onClick={() => {
                closeSidebar();
                navigate("/layout3/profile");
              }}
            >
              View Profile
            </button>
            <button
              className="btn btn-danger w-100 mt-3"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="p-3">
            <Link to="/layout3/login">
              <button className="btn btn-primary w-100">Login</button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAccountBar;
