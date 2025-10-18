import React, { useState } from "react";
import Slider from "react-slick";
import styles from "./ShopProductSection.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function ShopProductSection() {
  const [activeTab, setActiveTab] = useState("shop");

  const shopPages = [
    "shop-banner",
    "shop-category-slider",
    "shop-category",
    "shop-left-sidebar",
    "shop-list",
    "shop-right-sidebar",
    "shop-top-filter",
  ];

  const productPages = [
    "product-4-image",
    "product-bottom-thumbnail",
    "product-bundle",
    "product-left-thumbnail",
    "product-right-thumbnail",
    "product-slider",
    "product-sticky",
    "product-theme",
  ];

  const sellerPages = [
    "seller-become",
    "seller-dashboard",
    "seller-detail",
    "seller-detail-2",
    "seller-grid",
    "seller-grid-2",
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 3000,
    arrows: true,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const renderSlider = (pages, folder) => (
    <Slider {...sliderSettings}>
      {pages.map((page, i) => (
        <div key={i} className={styles.card}>
          <div className={styles.imageContainer}>
            <a href={`front-end/${page}.html`} target="_blank" rel="noreferrer">
              <img
                src={`assets/images/landing-image/pages/${folder}/${page}.jpg`}
                alt={page}
                className={`${styles.image} img-fluid`}
              />
            </a>
            <div className={styles.visitButton}>
              <button
                onClick={() => (window.location.href = `front-end/${page}.html`)}
                className="btn-md btn-md-animation"
              >
                Visit Demo
              </button>
            </div>
          </div>
        </div>
      ))}
    </Slider>
  );

  return (
    <section className={styles.section}>
      <div className="container-fluid-lg">
        <div className="title text-center">
          <h2 className="text-black">Shop & Product Pages</h2>
          <p className="text-black">
            Fastkart includes 7 variations of Shop pages & 5 variations of Product pages.
          </p>
        </div>

        {/* Tabs */}
        <div className="d-flex justify-content-center gap-3 mt-4">
          <button
            onClick={() => setActiveTab("shop")}
            className={`${styles.tabBtn} ${activeTab === "shop" ? styles.active : ""}`}
          >
            Shop Page
          </button>
          <button
            onClick={() => setActiveTab("product")}
            className={`${styles.tabBtn} ${activeTab === "product" ? styles.active : ""}`}
          >
            Product Page
          </button>
          <button
            onClick={() => setActiveTab("seller")}
            className={`${styles.tabBtn} ${activeTab === "seller" ? styles.active : ""}`}
          >
            Seller Page
          </button>
        </div>

        {/* Carrusel dinámico */}
        <div className="mt-5">
          {activeTab === "shop" && renderSlider(shopPages, "shop-page")}
          {activeTab === "product" && renderSlider(productPages, "product-page")}
          {activeTab === "seller" && renderSlider(sellerPages, "seller-page")}
        </div>
      </div>
    </section>
  );
}
