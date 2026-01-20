import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Title from "../title/Title";

const reviews = [
  {
    name: "Ali",
    date: "نوفمبر 2024",
    rating: 5,
    comment:
      "هذه الشقة جميلة ومريحة! زرتها مع عائلتي، وكانت رائعة بكل خدماتها. قريب من المولات والمقاهي والمطار. أنصح بها بشدة.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    source: "Airbnb",
    stays: 6,
  },
  {
    name: "Omar",
    date: "نوفمبر 2024",
    rating: 5,
    comment: "موقع جميل وقريب من جميع الخدمات.",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    source: "Airbnb",
    stays: 3,
  },
  {
    name: "سعد",
    date: "يناير 2024",
    rating: 5,
    comment:
      "البيت مريح والخدمات ممتازة. أنصح به للعائلات. تسجيل دخول سريع وسهل. النظافة فوق الممتاز.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    source: "Airbnb",
    stays: 2,
  },
  {
    name: "سعد",
    date: "يناير 2024",
    rating: 5,
    comment:
      "البيت مريح والخدمات ممتازة. أنصح به للعائلات. تسجيل دخول سريع وسهل. النظافة فوق الممتاز.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    source: "Airbnb",
    stays: 2,
  },
  {
    name: "سعد",
    date: "يناير 2024",
    rating: 5,
    comment:
      "البيت مريح والخدمات ممتازة. أنصح به للعائلات. تسجيل دخول سريع وسهل. النظافة فوق الممتاز.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    source: "Airbnb",
    stays: 2,
  },
  {
    name: "سعد",
    date: "يناير 2024",
    rating: 5,
    comment:
      "البيت مريح والخدمات ممتازة. أنصح به للعائلات. تسجيل دخول سريع وسهل. النظافة فوق الممتاز.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    source: "Airbnb",
    stays: 2,
  },
  {
    name: "سعد",
    date: "يناير 2024",
    rating: 5,
    comment:
      "البيت مريح والخدمات ممتازة. أنصح به للعائلات. تسجيل دخول سريع وسهل. النظافة فوق الممتاز.",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg",
    source: "Airbnb",
    stays: 2,
  },
  // يمكنك إضافة المزيد...
];

const TestimonialsSlider = ({ testimonials }) => {
  return (
    <div className="py-6 md:py-10 px-4 max-w-7xl mx-auto" dir="rtl">
      <Title title="اراء عملائنا" />
      <Swiper
        slidesPerView={1}
        spaceBetween={16}
        pagination={{ clickable: true }}
        breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        modules={[Pagination]}
      >
        {testimonials?.map((review, idx) => (
          <SwiperSlide key={idx}>
            <div className="bg-white rounded-lg md:rounded-xl border p-4 md:p-5 shadow-sm h-full flex flex-col justify-between mb-10 md:mb-12">
              <div className="flex-1">
                <div className="text-gray-500 text-xs md:text-sm mb-2">{review.date}</div>
                <div className="text-yellow-500 mb-2 md:mb-3 text-sm">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>
                <p className="text-xs md:text-sm text-gray-700 leading-relaxed min-h-[80px] md:min-h-[100px]">
                  {review.quote}
                </p>
              </div>
              <div className="flex items-center gap-2 md:gap-3 mt-3 md:mt-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-xs md:text-sm font-bold">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.job}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialsSlider;
