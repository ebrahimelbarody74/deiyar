import React from "react";
import imgCar from "../../assets/powerful-headlights-particle-view-modern-luxury-cars-parked-indoors-daytime 1.png";
import { FaCar } from "react-icons/fa";

function CategoryBox({ index, category }) {
  return (
    <div
      key={index}
      className="relative w-full h-32 md:h-60 bg-cover bg-center md:rounded-lg overflow-hidden group cursor-pointer"
      style={{
        backgroundImage: `url('${category?.image || imgCar}')`,
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-transparent transition-all duration-300"></div>
      <div className="absolute bottom-0 left-0 p-2 md:p-6 text-white z-10">
        <div className="flex items-center space-x-2">
          <FaCar className="text-2xl" />
          <span className="font-semibold">{category?.name || "Car"}</span>
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent group-hover:from-[#027B76] group-hover:to-transparent transition-all duration-300"></div>
    </div>
  );
}

export default CategoryBox;
