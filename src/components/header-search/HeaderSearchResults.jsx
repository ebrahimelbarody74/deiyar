import HeaderSearchItem from "./HeaderSearchItem";
import HeaderNoSearchResults from "./HeaderNoSearchResults";
// import SearchListLoading from "../loadingComponents/searchList-loading/SearchListLoading";
import PropTypes from "prop-types";
import HeaderNoSeachImage from "./HeaderNoSeachImage";
import { useNavigate } from "react-router";
import { setShowSearch } from "../../features/mainState/mainStateSlice";
import { useSearchParams } from "react-router-dom";
const HeaderSearchResults = ({
  searchData = null,
  isLoading,
  searchText = "",
  value,
}) => {
 

  return (
    <>
      {searchData?.data?.slice(0, 5)?.map((item) => (
        <HeaderSearchItem key={item.type_id} item={item} />
      ))}
      <button
        onClick={handleSearchIconClick}
        type="button"
        title="upload photo"
        className="w-full text-sm p-1.5 text-neutral-900 rounded-md mt-3 max-w-[220px] hover:opacity-90  bg-yellow-300 "
      >
        {lang === "ar" ? "عرض جميع نتائج البحث" : "Show All Result Search"}{" "}
      </button>
    </>
  );
};

HeaderSearchResults.propTypes = {
  searchData: PropTypes.object,
  isLoading: PropTypes.bool,
  searchText: PropTypes.string,
};

export default HeaderSearchResults;
