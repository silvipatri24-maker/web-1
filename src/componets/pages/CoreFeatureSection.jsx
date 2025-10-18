import React from "react";
import "./CoreFeatureSection.css";

export default function CoreFeatureSection() {
  const features = [
    { img: "1.png", name: "HTML 5" },
    { img: "2.png", name: "CSS 3" },
    { img: "3.png", name: "Bootstrap" },
    { img: "4.png", name: "Sass" },
    { img: "5.png", name: "W3C Validator" },
    { img: "6.png", name: "Unlimited Color" },
    { img: "7.png", name: "Product Zoom" },
    { img: "8.png", name: "Gulp" },
    { img: "9.png", name: "Social Link" },
    { img: "10.png", name: "Customer Support" },
    { img: "11.png", name: "Google Fonts" },
    { img: "12.png", name: "Product Compare" },
  ];

  return (
    <section className="core-feature-section section-b-space mb-4" id="core">
      <div className="container-fluid-lg">
        <div className="title text-center">
          <h3 className="theme-color">Endless Features</h3>
          <h2>Key Features</h2>
        </div>

        <div className="core-grid mt-4">
          <div className="row g-3 justify-content-center">
            {features.map((feature, i) => (
              <div
                key={i}
                className="col-xxl-2 col-lg-3 col-sm-4 col-6 d-flex justify-content-center"
              >
                <div
                  className={`core-feature-box wow fadeIn ${
                    i % 2 !== 0 ? "delay" : ""
                  }`}
                >
                  <div className="core-feature-image">
                    <img
                      src={`assets/images/landing-image/core-feature/${feature.img}`}
                      alt={feature.name}
                    />
                  </div>
                  <div className="core-feature-name">
                    <h4>{feature.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
