import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Layout3 from "./components-layout3/layout3";
import Layout5 from "./components-layout5/layout5";
import ChildCategoryPage from "./components-layout3/pages/ChildCategories";
import SubCategoryPage from "./components-layout3/pages/SubCategories";
import CategoryPage from "./components-layout3/pages/Category";
import Home from "./components-layout3/Home";
import ChildCategoryProducts from "./components-layout3/pages/ChildCategoryProduct";
import ForgotPassword from "./components-layout3/components/PopUp/ForgotPassword";
import Register from "./components-layout3/components/PopUp/Register";
import Login from "./components-layout3/components/PopUp/Login";
import CartPage from "./components-layout3/components/PopUp/CartPage";
import Checkout from "./components-layout3/components/PopUp/Checkout";
import Newsletter_Popup from "./components-layout5/components/Popup/NewsletterModal";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Theme loader wrapper
const ThemeLoader = ({ children }) => {
  const location = useLocation();
  useEffect(() => {
    fetch(`${BASE_URL}/session/create-session`, {
      method: "POST",
      credentials: "include",
    }).then((res) => res.json());
    // .then((data) => console.log(data));
  }, []);

  useEffect(() => {
    // Remove previous theme link if exists
    const existingLink = document.getElementById("theme-css");
    if (existingLink) {
      existingLink.remove();
    }

    // Determine which CSS file to load
    let themeHref = "";
    if (location.pathname.startsWith("/layout3")) {
      themeHref = "/assets/css/color3.css";
    } else if (location.pathname.startsWith("/layout5")) {
      themeHref = "/assets/css/color5.css";
    }

    // Add new theme link
    if (themeHref) {
      const link = document.createElement("link");
      link.id = "theme-css";
      link.rel = "stylesheet";
      link.href = themeHref;
      document.head.appendChild(link);
    }
  }, [location]);

  return children;
};

const App = () => {
  return (
    <BrowserRouter>
      <ThemeLoader>
        <Routes>
          {/* Redirect "/" to /layout3 */}
          <Route path="/" element={<Navigate to="/layout3" replace />} />

          <Route path="/layout3/*" element={<Layout3 />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          {/* category page */}
          <Route
            path="/category/:primaryCategoryId"
            element={<CategoryPage />}
          />
          {/* subcategories */}
          <Route
            path="/category/:primaryCategoryId/:categoryId"
            element={<SubCategoryPage />}
          />
          {/* childcategories */}
          <Route
            path="/subcategory/:subCategoryId"
            element={<ChildCategoryPage />}
          />
          <Route
            path="/child-category/:id"
            element={<ChildCategoryProducts />}
          />

          <Route path="/product/:id" element={<ChildCategoryProducts />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/layout5/*" element={<Layout5 />} />
        </Routes>
      </ThemeLoader>
    </BrowserRouter>
  );
};

export default App;
