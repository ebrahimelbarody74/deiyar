import { useCallback, useEffect, useState } from "react";
import useDebounce from "../../hooks/useDebounce";

import SearchInput from "./SearchInput";

// this is the search input component in header
const HeaderSearchInput = () => {
  const [searchText, setSearchText] = useState("");
  const debounceValue = useDebounce(searchText, 400);

  return (
    <>
      {/* mobile search input and results list container */}
      {
        <div
          className={`w-full flex items-center flex-col fixed inset-x-0 inset-y-0 bg-white z-[40] md:hidden
          ${"hidden md:hidden"}
          `}
        >
          {/* search input and cancel button top section in mobile view */}
          <div className="w-full flex items-center justify-between gap-[1px] p-3 animate-slideupFast">
            <SearchInput />
            <button
              id="close-search"
              type="button"
              className="text-red-500 text-sm bg-white hover:bg-gray-100 px-1 sm:px-2 py-1 rounded-md"
            >
              <p>{"Cancel"}</p>
            </button>
          </div>
          {/* search results  list container mobile */}
          <div
            className="w-full flex flex-col items-center px-2
        h-[100svh] overflow-y-auto rounded-lg md:hidden
           scrollbar-thin scrollbar-thumb-rounded-full  scrollbar-thumb-gray-300 scrollbar-track-white
        divide-y pb-24  bg-white  z-[40]"
          ></div>
        </div>
      }

      {/* desktop search input */}
      <div
        className={`w-full  items-center relative md:flex 
          ${"block"}
          `}
      >
        {/* input */}
        <SearchInput />
      </div>
    </>
  );
};

export default HeaderSearchInput;
