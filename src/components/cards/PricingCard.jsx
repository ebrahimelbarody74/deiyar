import img from "../../assets/Path.png";
export const PricingCard = ({ price, name, title, description, feature }) => {
  return (
    <div className="bg-[#F5F5F5] flex flex-col justify-between shadow-md rounded-xl p-2 md:p-4 group hover:bg-[#027B76] transition duration-300 ease-in-out">
      <div>
        <h2 className="text-2xl font-bold text-purple-800 mb-2 flex gap-2">
          <div className="text-2xl font-bold text-[#231D4F] mb-2 group-hover:text-white">
            {" "}
            $ {price}
          </div>
          <div className="text-xs font-medium text-[#848199] mt-3 group-hover:text-white">
            {" "}
            / {name}
          </div>
        </h2>
        <h3 className="text-xl font-semibold text-[#231D4F] mb-2 group-hover:text-white">
          {title}
        </h3>
        <p className="text-gray-600 mb-2 md:mb-4 text-xs md:text-[15px]  text-[#ECECEC] group-hover:text-white">
          {description}
        </p>
        <ul className="text-left mb-2 md:mb-4">
          {feature?.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-1 md:gap-2 mb-1 text-gray-700 text-xs md:text-lg group-hover:text-white"
            >
              <span className="text-green-600 group-hover:text-white bg-[#D9D9D9] w-5 h-5 rounded-full flex items-center justify-center">
                <img src={img} alt="" />
              </span>{" "}
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <button className=" w-full bg-[#027B76] group-hover:bg-white group-hover:text-black hover:opacity-90 py-2 rounded-2xl transform transition-transform duration-300 transition-opacity  text-white md:mt-10 md:mb-5">
        Choose plan
      </button>
    </div>
  );
};
