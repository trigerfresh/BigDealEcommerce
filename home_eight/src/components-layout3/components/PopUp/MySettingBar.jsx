import React from "react";

const SettingBar = ({ closeSidebar }) => {
  return (
    <div id="mySetting" className="add_to_cart right open-side">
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
          <h3>My Setting</h3>

          <div className="close-cart">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                closeSidebar();
              }}
            >
              <i className="fa fa-times" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="setting-block">
          <div className="form-group">
            <select>
              <option>Language</option>
              <option>English</option>
              <option>French</option>
              <option>Hindi</option>
            </select>
          </div>

          <div className="form-group">
            <select>
              <option>Currency</option>
              <option>Euro</option>
              <option>Rupees</option>
              <option>Pound</option>
              <option>Dollar</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingBar;
