import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";

import { useCallback } from "react";
import { ClickAwayListener } from "@mui/material";
import { setShowSearch } from "../../features/mainState/mainStateSlice";
import HeaderSearchResults from "./HeaderSearchResults";

const HeaderSearchMenu = ({ searchData = null, isLoading = false }) => {
  const dispatch = useDispatch();
  const { showSearch } = useSelector((state) => state.mainState);

  const onClickAway = useCallback(
    (e) => {
      // check if clicked away is on search icon in headerTopIcon then return
      //  also check if the click item is the search result item then should return without doing anything
      //  because will fire event to close the result when click on searchResult item itself
      //  because this makes some issues on mobile screen s
      if (
        e?.target?.id === "search_icon" ||
        e?.target?.id === "search_result_item"
      ) {
        return;
      }
      // close the search result
      dispatch(setShowSearch(Boolean(false)));
    },
    [dispatch]
  );
  if (!showSearch) return null;
  return (
    <>
      {/* desktop search result list */}
      <div className="w-full hidden md:block">
        <ClickAwayListener onClickAway={(e) => onClickAway(e)}>
          <div
            className="w-full flex flex-col items-center 
            h-[65svh] overflow-y-auto rounded-lg
            scrollbar-thin scrollbar-thumb-rounded-full 
            scrollbar-thumb-gray-300 scrollbar-track-white
              divide-y pb-24 bg-white z-[1000000]"
          >
            <HeaderSearchResults
              searchData={searchData}
              isLoading={isLoading}
            />
          </div>
        </ClickAwayListener>
      </div>
    </>
  );
};

HeaderSearchMenu.propTypes = {
  searchData: PropTypes.object,
  isLoading: PropTypes.bool,
  isMobile: PropTypes.bool,
};

export default HeaderSearchMenu;
