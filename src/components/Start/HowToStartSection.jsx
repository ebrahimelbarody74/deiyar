import React from "react";
import house from "../../assets/house.svg";
import Title from "../title/Title";

const HowToStartSection = ({ howstart }) => {
  return (
    <div className="page-section bg-white py-10">
      <div className="container mx-auto px-4">
        {/* Council Section Header */}

        <Title title={" كيف ابدأ؟"} />

        <div className="flex flex-wrap justify-center gap-10 text-right font-[Cairo] font-medium text-[20px] leading-[100%] tracking-[0%] md:container mx-auto">
          {howstart?.map((step, index) => (
            <div
              key={index}
              className="p-4 rounded-xl shadow-md w-full sm:w-[48%] lg:w-[40%] border"
            >
              <div className="flex gap-5 items-center mb-3 justify-center flex-col text-[#0E1924]">
                <div className="bg-[#3e8fb3] flex justify-center items-center rounded-full p-3 text-5xl font-bold text-white">
                  {index < 9 ? `0${index + 1}` : index + 1}
                </div>
                <h3 className="text-xl font-bold text-[#2D2C2C]">
                  {step.title}
                </h3>
              </div>
              {/* <img
                src={step.image}
                alt={step.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              /> */}
              <p className="text-sm text-[#717375]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowToStartSection;
