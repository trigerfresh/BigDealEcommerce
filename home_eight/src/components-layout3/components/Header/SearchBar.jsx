import React from "react";

const SearchInput = () => {
  return (
    <div className="input-block">
      <div className="input-box">
        <form className="big-deal-form">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Search a Product"
            />
            <div className="input-group-prepend search-line">
              <select>
                <option>All Category</option>
                <option>industrial</option>
                <option>sports</option>
              </select>
            </div>
            <span className="search">
              <i className="fa fa-search"></i>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchInput;
