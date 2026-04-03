import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const DEFAULT_IMAGE = "/assets/images/layout-3/insta/8.jpg";

const SectionTitle = () => {
  const [specialProducts, setSpecialProducts] = useState([]);

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };
  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/allproductswithdetails?type=special`)
      .then((res) => {
        const products = res.data?.data || [];

        const filteredProducts = products.filter(
          (product) => product.special === "1",
        );

        const shuffled = shuffleArray(filteredProducts);

        // If you want only 6 special products:
        setSpecialProducts(shuffled.slice(0, 6));

        // If you want ALL but random:
        // setSpecialProducts(shuffled);
      })
      .catch((err) => {
        console.error("Error fetching special products:", err);
        setSpecialProducts([]);
      });
  }, []);
  return (
    <div className="title1 section-mb-space">
      <h3>Special Product</h3>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          justifyContent: "center", // ✅ center horizontally
        }}
      >
        {specialProducts.map((product) => {
          const imagePath = product.image1
            ? product.image1.replace(/\\/g, "/")
            : DEFAULT_IMAGE;

          return (
            <div
              key={product._id}
              style={{
                width: "220px",
                border: "1px solid #eee",
                padding: "15px",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <img
                src={imagePath}
                alt={product.itemName}
                width="40"
                height="40"
                style={{ objectFit: "cover" }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = DEFAULT_IMAGE;
                }}
              />

              <h6 style={{ marginTop: "10px" }}>{product.itemName}</h6>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SectionTitle;
