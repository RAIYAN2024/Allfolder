"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

interface Banner {
  title: string;
  image: string;
  link: string;
}

export default function BannerSlider({ banners }: { banners: Banner[] }) {
  return (
    <>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000 }}
        speed={250}
        pagination={{ clickable: true }}
        loop
        className="overflow-hidden"
        spaceBetween={20}
        slidesPerView={1} // default 1 per screen
        breakpoints={{
          768: { slidesPerView: 1, spaceBetween: 0 }, // mobile
          // 768: { slidesPerView: 2, spaceBetween: 20 }, // tablet
          // 1024: { slidesPerView: 1, spaceBetween: 24 }, // desktop
          // 1440: { slidesPerView: 1, spaceBetween: 28 }, // large screen
        }}
      >
        {banners?.map((banner, i) => (
          <SwiperSlide key={i}>
            <a href={banner.link}>
              <Image
                src={banner.image}
                alt={banner.title}
                width={1200}
                height={400}
                className="w-full h-auto object-cover swiper-img"
                priority={i === 0} // preload first
                loading={i === 0 ? "eager" : "lazy"} // lazy load others
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
