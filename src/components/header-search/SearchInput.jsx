import { CiSearch } from "react-icons/ci";
import { useSelector } from "react-redux";
import { searchAr } from "../../lang/arabic/dataAr";
import { searchEn } from "../../lang/english/dataEn";
import { searchTr } from "../../lang/tr/datatr";
import { searchFr } from "../../lang/fr/datafr";
import { useMemo } from "react";

// search input component for header search input
const SearchInput = ({ value, onInputChange, showSearch, searchData }) => {
  const { lang } = useSelector((state) => state.mainState);

  const search = useMemo(() => {
    return lang === "ar"
      ? searchAr
      : lang === "en"
      ? searchEn
      : lang === "tr"
      ? searchTr
      : searchFr;
  }, [lang]);

  return (
    <>
      <div
        className="flex justify-between items-center w-full bg-white z-[20] 
         outline-none rounded-md border border-[#9F9F9F80] focus:ring-1 focus:ring-nasserTextColor"
        tabIndex="0" // Make the div focusable for better accessibility
        role="search"
        autoFocus={showSearch}
      >
        {/* search icon */}
        <button
          type="button"
          // onClick={handleSearchIconClick}
          className="p-1 md:p-2 hover:bg-gray-100 transition-colors duration-300"
        >
          <CiSearch className="text-[#8E8E8E] text-lg " aria-hidden="true" />
        </button>
        {/* search input */}
        <input
          id="search-input"
          // onFocus={() => dispatch(setShowSearch(Boolean(true)))}
          // value={value}
          placeholder={search + "..."}
          type="search"
          autoComplete="off"
          autoCorrect="off" // Disable auto-correction
          autoCapitalize="off" // Disable auto-capitalization
          spellCheck="false" // Disable spell checking
          className={`w-full px-3 py-0 md:py-2 bg-white text-sm text-neutral-900 outline-none border-none rounded-md`}
        />
        {/* advanced search */}
        {/* {searchData?.data?.length > 0 && showSearch && value && (
          <button
            onClick={handleSearchIconClick}
            type="button"
            className="text-[11px] px-0.5 py-2 w-full flex items-center gap-1 max-w-fit justify-center
             bg-yellow-50 hover:bg-yellow-100 transition-colors duration-300"
          >
            <span className="text-neutral-900">
              {lang === "en" ? "Advanced search" : "بحث متقدم"}
            </span>
            <IoIosArrowRoundForward
              className={`text-gray-500 text-lg ${
                lang === "ar" ? "rotate-180" : ""
              }`}
            />
          </button>
        )} */}
      </div>
    </>
  );
};

export default SearchInput;
