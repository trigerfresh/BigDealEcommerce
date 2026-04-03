import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const DEFAULT_IMAGE = "/assets/images/layout-3/collection-banner/8.jpg";

const CollectionBanner = () => {
  const [banners, setBanners] = useState([]);

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/get-active-offer-banners`)
      .then((res) => {
        const data = res.data?.data || [];

        if (Array.isArray(data)) {
          const shuffled = shuffleArray(data);

          // Pick only 3 random banners
          setBanners(shuffled.slice(0, 3));
        } else {
          setBanners([]);
        }
      })
      .catch(() => {
        setBanners([]);
      });
  }, []);

  const getImageUrl = (path) => {
    if (!path) return DEFAULT_IMAGE;
    const cleanPath = path.replace(/\\/g, "/");
    return `${cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`}`;
  };

  return (
    <section
      className="collection-banner section-pb-space"
      style={{ paddingTop: "30px" }}
    >
      <div className="container-fluid">
        <div className="row collection2">
          {banners.length > 0
            ? banners.map((banner, index) => (
                <div
                  className="col-12 col-md-4 d-flex"
                  key={banner._id || index}
                >
                  <div className="collection-banner-main banner-1 w-100 h-100">
                    <div className="collection-img">
                      <img
                        src={
                          banner.image
                            ? getImageUrl(banner.image)
                            : DEFAULT_IMAGE
                        }
                        className="img-fluid bg-img"
                        alt={banner.title || "banner"}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = DEFAULT_IMAGE;
                        }}
                      />
                    </div>

                    <div className="collection-banner-contain">
                      <div>
                        {/* Smaller Title */}
                        {banner.title ? (
                          <h3
                            className="main-title"
                            style={{
                              fontSize: "16px",
                              lineHeight: "20px",
                              fontWeight: "600",
                            }}
                          >
                            {banner.title.split(" ").map((word, idx) => (
                              <span
                                key={idx}
                                style={{
                                  display: "block",
                                  color: idx === 0 ? "#f1bb3a" : "#0083c1",
                                }}
                              >
                                {word}
                              </span>
                            ))}
                          </h3>
                        ) : (
                          <h3
                            className="main-title"
                            style={{
                              fontSize: "16px",
                              lineHeight: "20px",
                              fontWeight: "600",
                            }}
                          >
                            <span
                              style={{ display: "block", color: "#f1bb3a" }}
                            >
                              Title
                            </span>
                            <span
                              style={{
                                display: "block",
                                fontWeight: "bolder",
                                color: "#0083c1",
                              }}
                            >
                              Banner
                            </span>
                          </h3>
                        )}

                        <div className="shop">
                          {banner.url ? (
                            <a
                              href={banner.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Shop Now{" "}
                              <i className="fa fa-arrow-circle-right"></i>
                            </a>
                          ) : (
                            <a href="#">
                              Shop Now{" "}
                              <i className="fa fa-arrow-circle-right"></i>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : [1, 2, 3].map((item) => (
                <div className="col-md-4" key={item}>
                  <div className="collection-banner-main banner-1">
                    <div className="collection-img">
                      <img
                        src={DEFAULT_IMAGE}
                        className="img-fluid bg-img"
                        alt="default banner"
                      />
                    </div>

                    <div className="collection-banner-contain">
                      <div>
                        <h3
                          className="main-title"
                          style={{
                            fontSize: "16px",
                            lineHeight: "20px",
                            fontWeight: "600",
                          }}
                        >
                          <span style={{ display: "block", color: "#f1bb3a" }}>
                            Buckle
                          </span>
                          <span
                            style={{
                              display: "block",
                              fontWeight: "bolder",
                              color: "#0083c1",
                            }}
                          >
                            Men
                          </span>
                        </h3>

                        <div className="shop">
                          <a href="#">
                            Shop Now{" "}
                            <i className="fa fa-arrow-circle-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionBanner;
