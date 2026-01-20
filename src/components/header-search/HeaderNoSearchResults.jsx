import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { setShowSearch } from "../../features/mainState/mainStateSlice";

const HeaderNoSearchResults = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { lang } = useSelector((state) => state.mainState);
  const handleUploadClick = useCallback(() => {
    navigate({
      pathname: `/bh-${lang}/request-product`,
    });
    dispatch(setShowSearch(Boolean(false)));
  }, [dispatch, lang, navigate]);
  return (
    <div className="w-full flex flex-col gap-2 h-full justify-start items-center p-2 mt-10">
      <h3 className="text-lg font-medium text-neutral-800">
        {lang === "ar"
          ? "لم يوجد نتائج للبحث"
          : "No results found for your search"}
      </h3>
      <span className="text-sm text-neutral-400 px-1">
        {lang === "ar"
          ? "يمكنك تحميل صورة المنتج الذي تبحث عنه"
          : "You can upload an image of the product you're looking for, and we'll help you find an alternative."}
      </span>
      <span className="text-sm text-neutral-700 px-1">
        {lang === "ar"
          ? "أو يمكنك الضغط على الزر التالي لتحميل صورة المنتج"
          : "Or you can click the following button to upload an image of the product"}
      </span>
      <button
        onClick={handleUploadClick}
        type="button"
        title="upload photo"
        className="w-full text-sm p-1.5 text-neutral-900 rounded-md mt-3 max-w-[220px] hover:opacity-90  bg-yellow-300 "
      >
        {lang === "ar" ? "تحميل الآن" : "Upload now"}
      </button>
    </div>
  );
};

export default HeaderNoSearchResults;
