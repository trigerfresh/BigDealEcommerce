import React from "react";
import Slider from "react-slick";

const BoxCategory = () => {
  const items = [
    "10% off",
    "under @99",
    "free shipping",
    "extra 10% off",
    "$79 cashback",
    "80% off",
    "on sale",
    "only $49",
    "under @150",
    "save money",
  ];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 8,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <section className="box-category section-pb-space">
      <div className="container-fluid">
        <Slider {...settings}>
          {items.map((text, index) => (
            <div key={index} style={{ padding: "0 10px" }}>
              <div className="box-category-contain">
                <h4>{text}</h4>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default BoxCategory;
