import React from "react";
import img from "../../assets/Group (4).png";
import img2 from "../../assets/quote (1) 2.png";
import house from "../../assets/house.svg";
import Title from "../title/Title";
const CouncilSection = ({ council_speech }) => {
  return (
    <div className="page-section bg-white py-10">
      <div className="container mx-auto px-4">
        {/* Council Section Header */}
        <Title title={"  كلمة المجلس وأعضاءه"} />

        {/* Council Content */}
        <div className="flex flex-col md:flex-row gap-6 bg-white p-4 relative">
          {/* Council Image */}
          <div className="md:w-1/2 order-1 md:order-1">
            <img
              src={council_speech?.image}
              alt="عضو المجلس"
              className="council-image rounded"
            />
          </div>

          {/* Council Quote */}
          <div className="md:w-1/2 order-2 md:order-1 md:absolute md:left-64 md:bottom-0">
            <div className="quote-box bg-gray-50 p-6 rounded shadow-sm h-full">
              <span className="quote-marks right-quote">
                <img
                  src={img}
                  alt="علامة اقتباس"
                  className="council-image rounded w-8"
                />
              </span>
              <p className="text-[#2D2C2C] text-right leading-relaxed relative z-10 mb-0 text-xl">
                {council_speech?.speech}
              </p>
              <span className="quote-marks left-quote flex justify-end">
                <img
                  src={img2}
                  alt="علامة اقتباس"
                  className="council-image rounded w-8"
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CouncilSection;
