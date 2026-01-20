import { useSelector } from "react-redux";

const HeaderNoSeachImage = () => {
  const { lang } = useSelector((state) => state.mainState);
  return (
    <div className="w-[98%] mx-auto grid col-span-1 overflow-x-hidden">
      <div className="w-[95%] mx-auto aspect-w-16 aspect-h-7  sm:aspect-w-16 sm:aspect-h-4  animate-slideright mt-28 ">
        <img
          src="/assets-react/yellow-search.webp"
          alt="no search"
          className=" object-contain  mx-auto  "
          loading="lazy"
        />
      </div>
      <p className="text-sm text-gray-400 text-center text-balance">
        {lang === "ar"
          ? "إبحث عن علامة تجارية أو منتج أو فئة"
          : "Try searching for a Brand, Product, or Category"}
      </p>
    </div>
  );
};

export default HeaderNoSeachImage;
