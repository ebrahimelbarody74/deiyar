// import React, { useState } from "react";
// import TitleButton from "../TitleButton/TitleButton";

// const PackagesSection = ({ packages }) => {
//   const [openBoxes, setOpenBoxes] = useState({});

//   const toggleBox = (index) => {
//     setOpenBoxes((prev) => ({
//       ...prev,
//       [index]: !prev[index],
//     }));
//   };

//   return (
//     <section className="bg-white py-16 px-4 md:px-20 text-center">
//       <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
//         تعرف على الباقات{" "}
//       </h2>
//       <div className="p-6 space-y-6 max-w-7xl mx-auto">
//         {/* نعرض 3 بوكس في صف واحد */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {packages?.map((service, index) => (
//             <div key={index} className="border rounded shadow overflow-hidden">
//               <div
//                 onClick={() => toggleBox(index)}
//                 className="cursor-pointer p-4 bg-[#E8E8E8] border-b font-bold text-center"
//               >
//                 {service.title}
//               </div>
//               <div
//                 className={`content overflow-hidden transition-all duration-500 ease-in-out text-right space-y-2  ${
//                   openBoxes[index] ? "max-h-screen p-4" : "max-h-0 p-0"
//                 }`}
//               >
//                 {service?.description?.map((item, idx) => (
//                   <p
//                     key={idx}
//                     className={
//                       item.startsWith("-")
//                         ? "pl-4"
//                         : "text-center text-[#3E8FB3] font-semibold"
//                     }
//                   >
//                     {item}
//                   </p>
//                 ))}
//                 {/* يمكن تعديل هذا الجزء لإضافة محتوى إضافي حسب الحاجة */}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PackagesSection;

import React, { useState } from "react";
import { motion } from "framer-motion";

import img1 from "../../assets/ShoppingCart.png";
import img2 from "../../assets/GearSix.png";
import img3 from "../../assets/Meteor.png";
const icons = [img1, img2, img3]; // ترتيب الأيقونات حسب الباقات

const PackagesSection = ({ packages }) => {
  return (
    <div className="bg-white py-6 md:py-8 px-4 md:px-6 text-right">
      <motion.div
        className="text-center mb-6 md:mb-8"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <button className="text-[#1F89C3] border border-[#1F89C3] px-4 md:px-6 py-1.5 md:py-2 rounded-full text-base md:text-lg hover:bg-[#1F89C3] hover:text-white transition font-semibold">
          تعرف على الباقات
        </button>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {packages?.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`
                rounded-lg md:rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300
                ${
                  pkg?.highlight
                    ? "border-2 border-[#3E8FB3] bg-gradient-to-br from-blue-50 to-white"
                    : "border border-gray-200 bg-white"
                } 
                p-3 md:p-4 flex flex-col
              `}
            >
              {/* Header Section */}
              <div className="flex flex-col items-center mb-4 bg-[#F5F5F5] p-3 rounded-lg">
                <div className="bg-[#3E8FB3] w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mb-2 shadow-md">
                  <img
                    src={icons[index % icons.length]}
                    alt="icon"
                    className="w-7 h-7 md:w-8 md:h-8"
                  />
                </div>
                <h3 className="text-base md:text-lg font-bold mb-2 text-gray-800 text-center">
                  {pkg.title}
                </h3>
                <button className="bg-[#3E8FB3] text-white px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-semibold hover:bg-[#2d7a94] transition-all transform hover:scale-105">
                  اشترك الآن
                </button>
              </div>

              {/* Features List */}
              <ul className="flex-grow space-y-2 text-xs md:text-sm pr-1">
                {pkg?.description.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-[#717375] font-medium"
                  >
                    <span className="text-green-500 text-sm md:text-base mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Highlight Badge */}
              {pkg?.highlight && (
                <div className="mt-3 text-center">
                  <span className="inline-block bg-[#3E8FB3] text-white text-xs px-3 py-1 rounded-full font-semibold">
                    الأكثر شعبية
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PackagesSection;
