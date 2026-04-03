import React from "react";
import Slider from "react-slick";

const InstagramSection = () => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 7, // ✅ 7 images
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 5 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <section className="instagram section-pb-space">
      <div className="container-fluid">
        <div className="row">
          <div className="row p-0 position-relative">
            <Slider {...settings} className="insta-contant1">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <div key={num}>
                  <div className="instagram-box">
                    <img
                      src={`/assets/images/layout-3/insta/${num}.jpg`}
                      className="img-fluid"
                      alt="insta"
                    />
                    <div className="insta-cover">
                      <i className="fa fa-instagram"></i>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>

            {/* Center Title */}
            <div
              className="insta-sub-contant1"
              style={{
                position: "absolute",
                top: "50%",
                left: "48%",
                transform: "translate(-50%, -50%)",
                zIndex: 2,
                textAlign: "center",
              }}
            >
              <div
                className="insta-title"
                style={{
                  background: "#f1f1f1",
                  padding: "18px 40px",
                  display: "inline-block",
                }}
              >
                <h4 style={{ margin: 0 }}>
                  <span>#</span>
                  INSTAGRAM
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
