import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import styles from "./BlogSection.module.css";

export default function BlogSection() {
  const blogs = [
    {
      link: "front-end/blog-grid.html",
      img: "assets/images/landing-image/pages/blog-page/1.jpg",
    },
    {
      link: "front-end/blog-list.html",
      img: "assets/images/landing-image/pages/blog-page/2.jpg",
    },
    {
      link: "front-end/blog-detail.html",
      img: "assets/images/landing-image/pages/blog-page/3.jpg",
    },
  ];

  return (
    <section className={`${styles["blog-section"]} section-b-space overflow-hidden`} id="blog">
      <div className="container">
        <div className={`${styles.title} mt-0`}>
          <h3 className="theme-color">Share your Stories</h3>
          <h2>Blogging with style</h2>
        </div>

        <div className="row">
          <div className="col-11 mx-auto">
            <Swiper
              modules={[Pagination]}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              breakpoints={{
                768: { slidesPerView: 2 },
                992: { slidesPerView: 3 },
              }}
              className={`${styles.mySwiper} wow fadeInUp`}
            >
              {blogs.map((blog, index) => (
                <SwiperSlide key={index}>
                  <a href={blog.link} target="_blank" rel="noreferrer">
                    <img src={blog.img} alt={`Blog ${index + 1}`} className="img-fluid" />
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
