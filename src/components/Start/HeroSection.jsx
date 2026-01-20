import React from "react";
import { motion } from "framer-motion";
import vectorImage from "../../assets/Vector (15).png"; // Import image to use in React
import img from "../../assets/R (32).jpg";

const HeroSection = ({ msg_owner }) => {
  const heroSectionStyle = {
    backgroundImage: `url("${img}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <section
      className="hero-section relative text-white py-16"
      style={heroSectionStyle}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <motion.div
        className="container mx-auto px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          className="items-center flex justify-center text-3xl font-bold mb-5"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          رسالة للمالك
        </motion.h2>
        <motion.img
          src={vectorImage}
          className="w-8 h-8"
          alt=""
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        <motion.div
          dangerouslySetInnerHTML={{
            __html: msg_owner,
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
        <motion.img
          src={vectorImage}
          className="w-8 h-8 flex ms-auto"
          alt=""
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
