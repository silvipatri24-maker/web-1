import React, { useState } from "react";
import "./LayoutSection.css";

export default function LayoutSection() {
  const [activeTab, setActiveTab] = useState("front");

  const tabs = [
    { id: "front", label: "Front End" },
    { id: "back", label: "Back End" },
    { id: "email", label: "Email Template" },
    { id: "invoice", label: "Invoice Template" },
  ];

  const demos = {
    front: [
      { img: "index.jpg", title: "Kartshop", link: "index.html" },
      { img: "index-2.jpg", title: "Sweetshop", link: "index-2.html" },
      { img: "index-3.jpg", title: "Organic", link: "index-3.html" },
      { img: "index-4.jpg", title: "Supershop", link: "index-4.html" },
      { img: "index-5.jpg", title: "Classic Shop", link: "index-5.html" },
      { img: "index-6.jpg", title: "Furniture", link: "index-6.html" },
      { img: "index-7.jpg", title: "Search Oriented", link: "index-7.html" },
      { img: "index-8.jpg", title: "Category Focus", link: "index-8.html" },
      { img: "index-9.jpg", title: "Fashion", link: "index-9.html" },
      { img: "index-10.jpg", title: "Book", link: "index-10.html" },
      { img: "index-11.jpg", title: "Digital", link: "index-11.html" },
    ],
    back: [
      { img: "dashboard.jpg", title: "Dashboard", link: "dashboard.html" },
      { img: "add-new-product.jpg", title: "Add New Product", link: "add-new-product.html" },
      { img: "support-ticket.jpg", title: "Support Ticket", link: "support-ticket.html" },
      { img: "create-role.jpg", title: "Create Role", link: "create-role.html" },
      { img: "media.jpg", title: "Media", link: "media.html" },
      { img: "order-tracking.jpg", title: "Order Tracking", link: "order-tracking.html" },
    ],
    email: [
      { img: "abandonment-email.jpg", title: "Abandonment Template", link: "abandonment-email.html" },
      { img: "offer-templete.jpg", title: "Offer Template", link: "offer-templete.html" },
      { img: "order-success.jpg", title: "Order Success", link: "order-success.html" },
      { img: "reset-password.jpg", title: "Reset Password", link: "reset-password.html" },
      { img: "welcome.jpg", title: "Welcome Template", link: "welcome.html" },
    ],
    invoice: [
      { img: "invoice-1.jpg", title: "Invoice 1", link: "invoice-1.html" },
      { img: "invoice-2.jpg", title: "Invoice 2", link: "invoice-2.html" },
      { img: "invoice-3.jpg", title: "Invoice 3", link: "invoice-3.html" },
    ],
  };

  const getImagePath = (tabId, img) => {
    switch (tabId) {
      case "front":
        return `assets/images/landing-image/theme/front-end/${img}`;
      case "back":
        return `assets/images/landing-image/theme/back-end/${img}`;
      case "email":
        return `assets/images/landing-image/theme/email-templete/${img}`;
      case "invoice":
        return `assets/images/landing-image/theme/invoice-templete/${img}`;
      default:
        return "";
    }
  };

  return (
    <section className="layout-section section-b-space" id="demo">
      <div className="container-fluid-lg">
        <div className="title">
          <h3 className="theme-color">Unique Demos</h3>
          <h2>Homepages</h2>
          <p>
            Beautiful & Unique Demos for all your grocery & bakery Online Stores. Fastkart has all you need to
            create a perfect website. Fastkart mainly have 5 demos, anyone can use it for different purpose.
          </p>
        </div>

        {/* Tabs */}
        <ul className="nav nav-tabs custom-nav-tabs" role="tablist">
          {tabs.map((tab) => (
            <li key={tab.id} className="nav-item" role="presentation">
              <button
                className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                type="button"
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Content */}
        <div className="tab-content">
          <div className="tab-pane fade show active">
            <div className="row g-xl-5 g-4 justify-content-center">
              {demos[activeTab].map((demo, index) => (
                <div key={index} className="col-lg-4 col-sm-6">
                  <div className="layout-page-box wow fadeIn" style={{ animationDelay: `${index * 0.05}s` }}>
                    <div className="layout-image">
                      <a href={`/${activeTab}-end/${demo.link}`} target="_blank" rel="noreferrer">
                        <img
                          src={getImagePath(activeTab, demo.img)}
                          className="w-100"
                          alt={demo.title}
                        />
                      </a>
                    </div>
                    <a href={`/${activeTab}-end/${demo.link}`} target="_blank" rel="noreferrer" className="layout-name">
                      <h4>{demo.title}</h4>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
