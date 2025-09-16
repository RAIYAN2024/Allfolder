"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useGetBannerQuery } from "@/redux/api/bannerApi";

export default function Banner() {
  const { data, isLoading } = useGetBannerQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  // While loading (initially after reload), show a skeleton
  if (isLoading || !data?.banner?.length) {
    return (
      <div className="h-[300px] w-full bg-gray-100 animate-pulse rounded-lg" />
    );
  }

  return (
    <div className="mx-auto relative w-full">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        loop
        autoplay={{ delay: 3000 }}
        navigation
        pagination={{ clickable: true }}
      >
        {data.banner.map((banner, index) => (
          <SwiperSlide key={banner._id || index}>
            <div className="relative w-full h-full">
              <Image
                src={banner.image}
                alt={`Banner ${index + 1}`}
                width={2500}
                height={2500}
                className="object-cover"
                priority
                quality={100}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
