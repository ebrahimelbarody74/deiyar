import React from "react";
import img from "../../assets/Rectangle 7 (1).png";
import imgGreen from "../../assets/Rectangle 7 (2).png";

const PackageCard = ({ points, duration, expiration, isExpired }) => {
  return (
    <div className="bg-[#F5F5F5] rounded-xl shadow-xl p-2 flex flex-col">
      {/* Header with Points */}
      <div
        className="flex items-center justify-center rounded-t-xl text-center p-2"
        // style={{
        //   backgroundImage: isExpired ? `url("${img}")` : `url("${imgGreen}")`,
        //   backgroundSize: "cover",
        //   backgroundPosition: "center",
        //   height: "150px",
        // }}
      >
        <div className="relative">
          <img src={isExpired ? img : imgGreen} alt="" />
          <p className="text-white text-lg font-semibold   mt-[-110px] mb-16">
            <span className="text-white text-4xl font-bold mx-1">{points}</span>
            Remaining pts
          </p>
        </div>
      </div>

      {/* Package Details */}
      <div className="text-center mt-6 text-gray-600">
        <p className="text-sm md:text-base">Package Duration: {duration}</p>
        <p className="text-xs md:text-sm text-gray-400 mt-2">Expiration date</p>
        <p
          className={
            isExpired
              ? "text-xs md:text-lg text-gray-400"
              : "font-bold text-base md:text-lg"
          }
        >
          {expiration}
        </p>
      </div>

      {/* Pay Button */}
      {!isExpired && (
        <div className="mt-8 flex justify-center">
          <button
            className={`btn w-full py-2 rounded-full text-sm md:text-base font-semibold bg-green-500 text-white hover:bg-green-600 `}
            disabled={isExpired}
          >
            Get Code
          </button>
        </div>
      )}
    </div>
  );
};

const PackageCards = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {/* Active Package Card */}
        <PackageCard
          points={114}
          duration="3 Months"
          expiration="16-09-2024"
          isExpired={false}
        />
        {/* Expired Package Card */}
        <PackageCard
          points={0}
          duration="3 Months"
          expiration="16-09-2024"
          isExpired={true}
        />
        <PackageCard
          points={0}
          duration="3 Months"
          expiration="16-09-2024"
          isExpired={true}
        />
      </div>
    </div>
  );
};

export default PackageCards;
