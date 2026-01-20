import React from "react";
import { motion } from "framer-motion";
import img from "../../assets/image 2.png"; // Adjust the path as necessary
import img2 from "../../assets/image 3.png"; // Adjust the path as necessary
const ArabicRealEstateDesign = ({ about }) => {
  return (
    <div className="flex items-center justify-center p-3 md:p-4 py-4 md:py-5" dir="rtl">
      <div className="container w-full bg-white rounded-2xl md:rounded-3xl overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-10 lg:gap-16">
          {/* Images Section */}

          {/* Text Content Section */}
          <motion.div 
            className="lg:w-1/2 p-4 md:p-6 lg:p-8 flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-sm md:text-base"
              dangerouslySetInnerHTML={{ __html: about }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </motion.div>
          <motion.div 
            className="lg:w-1/2 relative p-3 md:p-4 lg:p-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Main Image */}
            <div className="relative">
              <motion.img
                src={img}
                alt="Living Room"
                className="w-full h-auto md:h-96 object-cover rounded-xl md:rounded-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />

              {/* Overlapping Image */}
              <motion.div 
                className="absolute bottom-6 md:bottom-8 -right-6 md:-right-10 w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64"
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <img
                  src={img2}
                  alt="Kitchen"
                  className="w-full h-full object-cover rounded-xl md:rounded-2xl shadow-lg"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ArabicRealEstateDesign;
