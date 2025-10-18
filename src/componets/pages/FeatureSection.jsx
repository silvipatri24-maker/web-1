import React from "react";
import "./FeatureSection.css";

export default function FeatureSection() {
  const features = [
    {
      imgMain: "assets/images/landing-image/layout/1.jpg",
      imgHeader: "assets/images/landing-image/layout/1-head.png",
      imgFooter: "assets/images/landing-image/layout/1-foot.png",
      title: "Header & Footer Builder",
      subtitle: "Design your website LTR or RTL",
      desc: "Fastkart comes with several headers and footer options for you to use on your website.",
      group: "feature-bg",
      delay: "0s",
    },
    {
      imgMain: "assets/images/landing-image/layout/4.jpg",
      title: "Dark & Light",
      subtitle: "Low-light environments",
      desc: "Useful feature for Night Owls or people who work during the night.",
      group: "feature-bg",
      delay: "0.05s",
    },
    {
      imgMain: "assets/images/landing-image/layout/2.jpg",
      title: "Unlimited Colors",
      subtitle: "Color Customization",
      desc: "Fastkart comes with unlimited possibility with color picker. Choose any color which suits...",
      group: "feature-bg feature-bg-2",
      delay: "0s",
    },
    {
      imgMain: "assets/images/landing-image/layout/5.jpg",
      title: "Auto Height Adjustable",
      subtitle: "Auto resize image option",
      desc: "Fastkart has covered all image sizes for your store needs; it has an auto resize image option.",
      group: "feature-bg feature-bg-2",
      delay: "0.05s",
    },
    {
      imgMain: "assets/images/landing-image/layout/3.jpg",
      title: "Easy RTL Integration",
      subtitle: "Multi language support",
      desc: "Fastkart supports multi-languages so it's easy to design a website in other languages.",
      group: "feature-bg feature-bg-3",
      delay: "0s",
    },
    {
      imgMain: "assets/images/landing-image/layout/6.jpg",
      title: "Lazy loading",
      subtitle: "Optimized for fast loading speed.",
      desc: "Lazy Load delays loading of images on long web pages. Images outside of the viewport are not loaded.",
      group: "feature-bg feature-bg-3",
      delay: "0.05s",
    },
  ];

  return (
    <section className="feature-section section-b-space" id="template">
      {/* Feature Icons */}
      <div className="feature-icon">
        <img
          src="assets/images/landing-image/icon/f1.png"
          className="img-1"
          alt="feature icon 1"
        />
        <img
          src="assets/images/landing-image/icon/f2.png"
          className="img-2"
          alt="feature icon 2"
        />
        <img
          src="assets/images/landing-image/icon/f3.png"
          className="img-3"
          alt="feature icon 3"
        />
      </div>

      <div className="container">
        {/* Title */}
        <div className="title">
          <h3 className="black">Why Choose Us?</h3>
          <h2>Features</h2>
          <p className="heading-foot">
            Fastkart HTML comes up with Creative & elegant design, clean code with all eCommerce needs. 
            It comes with a fully responsive design that looks perfect on different devices and screen sizes.
          </p>
        </div>

        {/* Features Grid */}
        <div className="row feature-grid justify-content-center g-5">
          {features.map((feature, index) => (
            <div key={index} className="col-xl-4 col-md-6">
              <div
                className={`${feature.group} wow fadeIn`}
                style={{ animationDelay: feature.delay }}
              >
                <div className="feature-box">
                  <div className="feature-image">
                    <img
                      src={feature.imgMain}
                      className="main-img"
                      alt={feature.title}
                    />

                    {feature.imgHeader && feature.imgFooter && (
                      <div className="header-footer">
                        <img
                          src={feature.imgHeader}
                          className="img-header img-fluid"
                          alt={`${feature.title} header`}
                        />
                        <img
                          src={feature.imgFooter}
                          className="img-footer img-fluid"
                          alt={`${feature.title} footer`}
                        />
                      </div>
                    )}
                  </div>

                  <div className="feature-contain">
                    <h6 className="theme-color">{feature.subtitle}</h6>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
