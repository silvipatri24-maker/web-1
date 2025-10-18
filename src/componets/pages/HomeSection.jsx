import React from "react";
import "./HomeSection.css";

export default function HomeSection() {
  const icons = Array.from({ length: 9 }, (_, i) => `assets/images/landing-image/icon/${i + 1}.png`);

  return (
    <section className="home-section pt-0 ratio_46" id="home">
      <div className="home-icon">
        {icons.map((src, i) => (
          <img key={i} src={src} className={`image-${i + 1}`} alt={`icon-${i + 1}`} />
        ))}
      </div>

      <div className="container-fluid-lg">
        <div className="row">
          <div className="col-12">
            <div className="home-image">
              <img
                src="assets/images/landing-image/home.png"
                className="img-fluid"
                alt="home"
              />
            </div>

            <div className="home-contain">
              <ul className="check-landing">
                <li>
                  <img
                    src="assets/images/landing-image/icon/check.svg"
                    alt="check"
                  />
                  <h4>Dark Mode</h4>
                </li>
                <li>
                  <img
                    src="assets/images/landing-image/icon/check.svg"
                    alt="check"
                  />
                  <h4>Easy RTL Integration</h4>
                </li>
              </ul>

              <h1>
                MULTI-PURPOSE ECOMMERCE{" "}
                <span className="theme-color">
                  <img
                    src="assets/images/landing-image/icon/border.png"
                    alt="border"
                  />{" "}
                  GROCERY
                </span>{" "}
                TEMPLATE
              </h1>

              <div className="page-button-group">
                <ul>
                  <li>
                    <a
                      href="front-end/index.html"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-md btn-md-animation page-button"
                    >
                      Front end
                    </a>
                  </li>
                  <li>
                    <a
                      href="back-end/index.html"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-md btn-md-animation page-button"
                    >
                      Back end
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
