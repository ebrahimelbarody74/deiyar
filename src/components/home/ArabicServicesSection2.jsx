import React, { useState } from "react";
import Title from "../title/Title";

const ArabicServicesSection = ({ services }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="py-16 px-4" dir="rtl">
      <div className="max-w-6xl mx-auto">
        <Title title="تعرف على خدماتنا" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services?.map((service, index) => (
            <div key={index} className="relative">
              <div
                onClick={() => setActiveIndex(index)}
                className={`group p-5 rounded-2xl shadow-sm h-full flex flex-col cursor-pointer transition-transform transform hover:scale-105 ${
                  activeIndex === index
                    ? "bg-[#3E8FB3] text-white"
                    : "bg-white text-[#3E8FB3] hover:bg-[#3E8FB3] hover:text-white"
                }`}
              >
                {/* أيقونة والعنوان */}
                <div className="text-4xl mb-2 flex justify-center">
                  {/* مثال على الأيقونة فقط */}
                  <div className="w-16 h-16 rounded-full flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-blue-400 group-hover:text-white transition-colors duration-300"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2L2 7v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7l-10-5zm0 2.5L19 8.5v8h-3v-5h-8v5H5v-8l7-4z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-center leading-relaxed">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        {activeIndex !== null && (
          <div className="px-4 pt-5" dir="rtl">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
                {services[activeIndex]?.services?.map((subService, idx) => (
                  <div key={idx} className="relative">
                    <div className="group p-5 rounded-2xl shadow-sm h-full flex flex-col bg-white text-[#3E8FB3]">
                      <h3 className="text-lg font-bold mb-5 leading-relaxed">
                        {subService.title}
                      </h3>
                      <div className="text-right space-y-2 text-sm leading-relaxed flex-1">
                        {subService.items.map((item, index) => (
                          <div key={index} className="flex items-start">
                            <span className="ml-2 text-xs">-</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArabicServicesSection;
