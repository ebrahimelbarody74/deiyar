// import React from "react";
// import img from "../../assets/257a8bd4f3df20edec3569a9ec10778de5b2d379 (1).jpg";

// const StepsBanner = ({ howhosting }) => {
//   const positions = [
//     "top-10 right-10",
//     "top-10 left-2/3 traxnsform -translate-x-1/2",
//     "top-28 left-1/3 transform -translate-x-1/2",
//     "top-16 left-10",
//     "bottom-32 right-20",
//     "bottom-32 left-1/2 transform -translate-x-1/2",
//     "bottom-10 left-32",
//   ];

//   return (
//     <div
//       className="relative w-full h-[60vh] bg-cover bg-center"
//       style={{
//         backgroundImage: `url('${img}')`,
//       }}
//     >
//       {howhosting?.map((step, index) => (
//         <div
//           key={index}
//           className={`absolute ${positions[index]} text-white text-center`}
//         >
//           {/* <img
//             src={step.image}
//             alt={`Step ${index + 1}`}
//             className="w-12 h-12 mx-auto mb-2"
//           /> */}
//           <h2 className="text-7xl font-bold">
//             {String(index + 1).padStart(2, "0")}
//           </h2>
//           <p className="text-lg">{step.title}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default StepsBanner;

import React from "react";

const StepCards = ({ howhosting }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 rtl text-right mt-8 lg:max-w-7xl m-auto justify-center pb-12">
      {howhosting?.map((text, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm px-6 py-4 text-gray-700 border max-w-[300px]"
        >
          <p className="text-sm leading-relaxed">
            <span className="text-blue-500 font-bold ml-1">{index + 1}-</span>
            {text?.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StepCards;
