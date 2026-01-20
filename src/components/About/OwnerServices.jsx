import React, { useState } from "react";
import { motion } from "framer-motion";
import Title from "../title/Title";

const OwnerServices = ({ provide_owenr }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = provide_owenr[activeIndex];

  return (
    <section className="py-6 md:py-8">
      <div className="container mx-auto px-4 md:px-6">
        <Title title="وش نوفر للمالك؟" className="text-white drop-shadow-lg" />

        {/* ✅ الكروت العلوية */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
          {provide_owenr?.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`group p-4 md:p-5 text-center cursor-pointer transition-all duration-500 rounded-lg md:rounded-xl border ${
                  activeIndex === index
                    ? "bg-[#3E8FB3] text-white scale-105"
                    : "bg-white text-[#3E8FB3] hover:bg-[#3E8FB3] hover:text-white"
                }`}
              >
                <div className="flex justify-center mb-3 w-[85%] md:w-[90%] m-auto bg-white rounded-xl transition-all duration-500">
                  <div className="floating w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center">
                    <img
                      src={service.image}
                      alt="خدمة"
                      className={`h-32 w-32 md:h-40 md:w-40 object-contain transition-transform duration-500 ${
                        activeIndex === index
                          ? "scale-110"
                          : "group-hover:scale-110"
                      }`}
                    />
                  </div>
                </div>
                <h3
                  className={`text-base md:text-lg font-bold mb-3 transition-colors duration-500 ${
                    activeIndex === index
                      ? "text-white"
                      : "text-[#3E8FB3] group-hover:text-white"
                  }`}
                >
                  {service.title}
                </h3>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ✅ التفاصيل تحت الكروت - واحدة فقط */}
        {Array.isArray(activeService?.description) && (
          <motion.div 
            className="mt-6 md:mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {activeService.description.map((desc, idx) => (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  key={idx}
                  className="border border-[#3E8FB3] p-3 rounded-lg md:rounded-xl bg-white text-[#3E8FB3] shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-[#3E8FB3] text-white text-xs md:text-sm flex items-center justify-center font-bold flex-shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-xs md:text-sm">{desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default OwnerServices;
