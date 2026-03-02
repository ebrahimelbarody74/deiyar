import React from "react";
import img from "../../assets/thumbnail_547ef761-2a12-425a-9953-afea15c47b55.png.2048x2048_q85.jpg";
import Title from "../title/Title";
const StepsBannerImage = ({ howhosting }) => {
  // Responsive positions using Tailwind breakpoints
  const positions = [
    "top-6 right-4 sm:top-10 sm:right-10",
    "top-10 left-1/2 transform -translate-x-1/2 sm:left-2/3",
    "top-24 left-1/2 transform -translate-x-1/2 sm:left-1/3",
    "top-20 left-4 sm:left-10",
    "bottom-28 right-6 sm:right-20",
    "bottom-12 sm:bottom-28 left-1/2 transform -translate-x-1/2",
    "bottom-4 left-6 sm:left-32",
  ];

  return (
    <div
      className="relative w-full h-[45vh] md:h-[55vh] bg-cover bg-center"
      style={{
        backgroundImage: `url('${img}')`,
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      <div className="absolute inset-0 z-10">
        <Title
          title="كيف تستضيف؟"
          className="text-white drop-shadow-lg pt-2 md:pt-3"
          color="white"
        />

        {howhosting?.map((step, index) => (
          <div
            key={index}
            className={`absolute ${positions[index]} text-white text-center max-w-[100px] md:max-w-[150px]`}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {String(index + 1).padStart(2, "0")}
            </h2>
            <p className="text-xs md:text-sm lg:text-base mt-0.5 md:mt-1">
              {step.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepsBannerImage;
