"use client";

import { getServiceData } from "@/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { useLanguage } from "@/components/language-provider";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export const SliderServices = () => {
  const { locale } = useLanguage();
  const services = getServiceData(locale);

  return (
    <div className="w-full max-w-6xl mx-auto">
      <Swiper
        key={locale}
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={false}
        autoplay={{
          delay: 3800,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        className="services-swiper w-full pb-14"
      >
        {services.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="card-hover px-6 py-6 h-full min-h-[340px] flex flex-col group">
              <div className="mb-4 text-tech-500 group-hover:text-intelligent-400 transition-colors duration-300">
                {item.icon}
              </div>
              <div className="flex-1 flex flex-col">
                <span className="text-[11px] font-mono uppercase tracking-wider text-tech-400 mb-2">
                  {item.category}
                </span>
                <h3 className="mb-3 text-xl font-bold text-white group-hover:text-tech-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed flex-1 mb-4">
                  {item.description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-700/50 flex items-center justify-between text-xs text-slate-400">
                  <span>
                    {locale === "en" ? "Production-grade delivery" : "Entrega lista para producción"}
                  </span>
                  <span className="text-tech-400 group-hover:text-intelligent-400 transition-colors" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
