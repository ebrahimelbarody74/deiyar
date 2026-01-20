import React from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import Title from "../title/Title";

// const data = [
//   {
//     image: "/images/image1.jpg",
//     title: "شقه 120 م تطل علي....",
//     desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inr in",
//     location: "السعودية",
//   },
//   {
//     image: "/images/image2.jpg",
//     title: "العنوان الرئيسي",
//     desc: "اذا كنت تتطلع الى عدد اكبر من الفقرات يتيح لك مولد النص العربي زياده عدد الفقرات",
//     location: "السعودية",
//   },
//   {
//     image: "/images/image3.jpg",
//     title: "شقه 120 م تطل علي....",
//     desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inr in",
//     location: "السعودية",
//   },
//   {
//     image: "/images/image3.jpg",
//     title: "شقه 120 م تطل علي....",
//     desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inr in",
//     location: "السعودية",
//   },
//   {
//     image: "/images/image3.jpg",
//     title: "شقه 120 م تطل علي....",
//     desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inr in",
//     location: "السعودية",
//   },
//   {
//     image: "/images/image3.jpg",
//     title: "شقه 120 م تطل علي....",
//     desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor inr in",
//     location: "السعودية",
//   },
// ];

const BlogSwiper = ({ blogs }) => {
  return (
    <div className="w-full max-w-6xl mx-auto py-6 md:py-8 text-right px-4">
      <Title title={"المدونة"} />
      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ el: ".custom-pagination", clickable: true }}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          768: {
            slidesPerView: 2.2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="relative"
      >
        {blogs?.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className={`bg-white shadow-md rounded-lg md:rounded-xl p-3 md:p-4 h-full flex flex-col justify-between my-2 ${
                index === 1 ? "shadow-lg bg-blue-50 scale-105" : ""
              }`}
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-32 md:h-36 object-cover rounded-lg md:rounded-xl mb-3"
              />
              <h3 className="font-bold text-sm md:text-base text-gray-800 mb-2">
                {item.name}
              </h3>
              <p className="text-xs md:text-sm text-gray-600 mb-2 line-clamp-3">
                {item.description}
              </p>
              <div className="text-xs md:text-sm text-gray-500 flex items-center justify-end gap-1">
                <span>{item.location}</span>
                <span className="text-blue-500">📍</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Arrows + Dots container */}
      <div className="flex items-center justify-center gap-6 mt-8 md:mt-10 relative">
        {/* Dots */}
        <div className="custom-pagination flex justify-center gap-2" />

        {/* Arrows */}
        <div className="flex items-center gap-2">
          <button className="custom-prev text-gray-600 hover:text-blue-500 p-1.5 md:p-2 rounded-full absolute left-[55%]">
            <HiChevronRight size={24} className="md:w-7 md:h-7" />
          </button>
          <button className="custom-next text-gray-600 hover:text-blue-500 p-1.5 md:p-2 rounded-full absolute right-[53%]">
            <HiChevronLeft size={24} className="md:w-7 md:h-7" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogSwiper;
