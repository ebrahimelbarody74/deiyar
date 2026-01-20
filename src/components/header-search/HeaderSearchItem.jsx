import PropTypes from "prop-types";
import { CiSearch } from "react-icons/ci";
import Image from "../my-image/Image";
import { Link, useLocation } from "react-router-dom";
import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setShowSearch } from "../../features/mainState/mainStateSlice";
import { getCleanUrlName } from "../../utils/getCleanUrlName";
const HeaderSearchItem = ({ item = null }) => {
  const { lang } = useSelector((state) => state.mainState);
  let location = useLocation();

  const dispatch = useDispatch();

  // * remove special char from item name
  const updatedName = useMemo(() => {
    if (!item || !item.name) return;
    // const newName = item.name.replaceAll(/[ #%/]/g, "-");
    const newName = getCleanUrlName(item.name);
    return newName;
  }, [item]);

  //* return link url based on item type
  const linkUrl = useMemo(() => {
    if (!item) return;

    switch (item.type) {
      case "product":
        if (item.url_alias) {
          const url = item.url_alias[lang] || item.url_alias.en || "";
          return url !== ""
            ? `/bh-${lang}/${url}`
            : `/product-details/${updatedName}/${item.type_id}`;
        } else {
          return `/product-details/${updatedName}/${item.type_id}`;
        }
      case "category":
        return `/bh-${lang}/categories/${updatedName}/${item.type_id}`;
      case "manufacturer":
        return `/bh-${lang}/brands/products?brandName=${updatedName}&brandId=${item.type_id}`;
      default:
        return null;
    }
  }, [item, lang, updatedName]);

  //* return link state based on item type
  const linkState = useMemo(() => {
    if (!item || item?.type !== "product") {
      return null;
    }
    return {
      background: location,
      productId: item.type_id,
    };
  }, [item, location]);

  //* close search menu on item click
  const onItemClick = useCallback(() => {
    dispatch(setShowSearch(false));
  }, [dispatch]);

  //* return null if item is not provided
  if (!item) return null;

  return (
    <Link
      id="search_result_item"
      to={linkUrl}
      state={linkState}
      onClick={() => onItemClick()}
      className="w-full flex items-center min-h-[60px] max-h-[60px] hover:bg-gray-100 transition"
    >
      <CiSearch className="mx-2" id="search_result_item" />
      <div
        className="text-sm truncate flex-1 w-[99%] flex flex-col items-start py-1"
        id="search_result_item"
      >
        <span
          className={` text-neutral-900 text-sm truncate w-full`}
          id="search_result_item"
        >
          {item.local_name.replace("&amp;", "&")}
        </span>
        <span
          id="search_result_item"
          className="text-xs text-neutral-400 font-sans"
        >
          {item.type}
        </span>
      </div>
      <div
        id="search_result_item"
        className="flex items-center p-1 mix-blend-multiply"
      >
        <Image
          id="search_result_item"
          src={item.image}
          alt={item.name}
          width="50px"
          // placeholderSrc="/assets-react/lazy copy.webp"
          className="max-h-[50px] object-contain mix-blend-multiply"
        />
      </div>
    </Link>
  );
};

HeaderSearchItem.propTypes = {
  item: PropTypes.object,
};

export default HeaderSearchItem;
