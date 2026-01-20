import React from "react";
import { motion } from "framer-motion";
import img from "../../assets/luxury-living-room-with-comfortable-sofa-and-throw-pillows.jpg";
const StatsSection = ({ statistics }) => {
  return (
    <section
      className="relative text-white text-center py-8 md:py-12 bg-cover bg-center px-4"
      style={{
        backgroundImage: `url('${img}')`,
      }}
    >
      <div className="bg-black bg-opacity-50 w-full h-full absolute inset-0"></div>
      <div className="relative z-10">
        <motion.h2
          className="text-xl md:text-3xl font-bold mb-6 md:mb-8"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          نحن في أرقام
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {statistics?.map((e, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.p 
                className="text-2xl md:text-4xl font-bold leading-snug"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
              >
                {e?.value}+
              </motion.p>
              <p className="mt-1 md:mt-2 text-xs md:text-base">{e.title}</p>
            </motion.div>
          ))}
          {/* <div>
            <p className="text-3xl md:text-5xl font-bold leading-snug">
              +100.000
            </p>
            <p className="mt-1 md:mt-2 text-sm md:text-xl">ليلة محجوزة</p>
          </div>
          <div>
            <p className="text-3xl md:text-5xl font-bold leading-snug">220</p>
            <p className="mt-1 md:mt-2 text-sm md:text-xl">وحدة سكنية</p>
          </div>
          <div>
            <p className="text-3xl md:text-5xl font-bold leading-snug">
              50.000
            </p>
            <p className="mt-1 md:mt-2 text-sm md:text-xl">ضيف</p>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
