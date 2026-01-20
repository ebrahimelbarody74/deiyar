// HeroSection.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { Autoplay } from "swiper/modules";
import { useState } from "react";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const HeroSection = ({ hero }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.section 
      className="relative p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="mySwiper"
        loop={true}
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative overflow-hidden rounded-[40px]">
            <img
              src={hero?.[0]?.image}
              alt="Slide 1"
              className="w-full md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center text-white text-center px-4 md:pr-20">
              <div className="text-start">
                <h1 className="text-xl md:text-5xl font-bold mb-4 max-w-3xl md:leading-relaxed">
                  {hero?.[0]?.title}
                </h1>
                <p className="text-lg md:text-xl max-w-3xl md:leading-relaxed">
                  {hero?.[0]?.subtitle}
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative overflow-hidden rounded-[40px]">
            <img
              src={hero?.[1]?.image}
              alt="Slide 2"
              className="w-full md:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col md:flex-row items-center md:items-center justify-center md:justify-between text-white px-4 md:px-8 lg:px-20 py-6 md:py-0 gap-4 md:gap-6">
              <div className="text-center md:text-start w-full md:w-auto">
                <h1 className="text-lg md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 max-w-3xl md:leading-relaxed bg-[#3E8FB3] p-2 px-4 md:p-3 md:px-5 rounded-full inline-block">
                  شقق ضخمه للايجار
                </h1>
                <p className="text-base md:text-lg lg:text-xl max-w-3xl md:leading-relaxed text-center md:text-right">
                  اقامه قصيره لذكريات لا تنسى
                </p>
              </div>

              {/* زر فقط على الموبايل */}
              <div className="md:hidden w-full px-4">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-[#3597B4] text-white w-full py-3 rounded-lg font-semibold text-lg shadow-lg hover:bg-[#2d7a94] transition-colors"
                >
                  احسب دخلك
                </button>
              </div>

              {/* Form على الشاشات الكبيرة */}
              <div className="hidden md:block bg-white md:w-[450px] lg:w-[500px] p-6 lg:p-8 rounded-2xl shadow-lg">
                <button className="bg-[#3597B4] text-white w-full py-2.5 rounded-md font-semibold text-lg mb-6 hover:bg-[#2d7a94] transition-colors">
                  احسب دخلك
                </button>

                <div className="grid grid-cols-2 gap-4 text-right text-black">
                  {[
                    "عدد الوحدات",
                    "المدينه",
                    "عدد الغرف",
                    "الصالات",
                    "الفتره المتاحه",
                    "المرافق",
                    "التصنيف",
                    "التقييم",
                  ].map((label, index) => (
                    <div key={index}>
                      <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3597B4] bg-white">
                        <option>{label}</option>
                      </select>
                    </div>
                  ))}
                </div>

                <div className="text-center mt-6">
                  <button className="bg-[#3597B4] text-white px-8 py-2.5 rounded-md font-semibold text-base hover:bg-[#2d7a94] transition-colors">
                    احجز دارك
                  </button>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      {/* Modal للموبايل */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black bg-opacity-50 p-0 md:p-4 transition-opacity duration-300"
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="bg-white w-full md:max-w-2xl rounded-t-3xl md:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto transform transition-all duration-300 ease-out"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center rounded-t-3xl md:rounded-t-2xl">
              <h2 className="text-xl font-bold text-gray-800">احسب دخلك</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
              >
                ✕
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 text-right text-black mb-6">
                {[
                  "عدد الوحدات",
                  "المدينه",
                  "عدد الغرف",
                  "الصالات",
                  "الفتره المتاحه",
                  "المرافق",
                  "التصنيف",
                  "التقييم",
                ].map((label, index) => (
                  <div key={index}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {label}
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3597B4] focus:border-transparent bg-white">
                      <option>اختر {label}</option>
                    </select>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <button className="bg-[#3597B4] text-white w-full py-3 rounded-lg font-semibold text-base hover:bg-[#2d7a94] transition-colors shadow-md">
                  احجز دارك
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default HeroSection;
