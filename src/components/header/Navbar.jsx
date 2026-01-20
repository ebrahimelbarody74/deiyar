import React from "react";
import { NavLink } from "react-router-dom";
import {
  aboutEn,
  categoryEn,
  contactusEn,
  homeEn,
  packagesEn,
  privacyEn,
  storesEn,
} from "../../lang/english/dataEn";
import { useSelector } from "react-redux";
import {
  aboutAr,
  categoryAr,
  homeAr,
  packagesAr,
  privacyAr,
  storesAr,
  contactusAr,
} from "../../lang/arabic/dataAr";
import {
  categoryTr,
  homeTr,
  packagesTr,
  privacyTr,
  storesTr,
  aboutTr,
  contactusTr,
} from "../../lang/tr/datatr";
import {
  categoryFr,
  homeFr,
  packagesFr,
  privacyFr,
  storesFr,
  aboutFr,
  contactusFr,
} from "../../lang/fr/datafr";

function Navbar() {
  const { lang } = useSelector((state) => state.mainState);
  console.log(lang);
  return (
    <div className="hidden xl:flex items-center gap-6 justify-center w-full">
      <NavLink
        to={`/`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {lang == "en"
          ? homeEn
          : lang == "ar"
          ? homeAr
          : lang == "tr"
          ? homeTr
          : homeFr}
      </NavLink>
      <NavLink
        to={`/categories`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {" "}
        {lang == "en"
          ? categoryEn
          : lang == "ar"
          ? categoryAr
          : lang == "tr"
          ? categoryTr
          : categoryFr}
      </NavLink>
      <NavLink
        to={`/stores`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {lang == "en"
          ? storesEn
          : lang == "ar"
          ? storesAr
          : lang == "tr"
          ? storesTr
          : storesFr}
      </NavLink>
      <NavLink
        to={`/packages`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {lang == "en"
          ? packagesEn
          : lang == "ar"
          ? packagesAr
          : lang == "tr"
          ? packagesTr
          : packagesFr}
      </NavLink>
      <NavLink
        to={`/privacy`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {lang == "en"
          ? privacyEn
          : lang == "ar"
          ? privacyAr
          : lang == "tr"
          ? privacyTr
          : privacyFr}
      </NavLink>
      <NavLink
        to={`/about`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {lang == "en"
          ? aboutEn
          : lang == "ar"
          ? aboutAr
          : lang == "tr"
          ? aboutTr
          : aboutFr}
      </NavLink>
      <NavLink
        to={`/how-use`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        How to use
      </NavLink>
      <NavLink
        to={`/contact`}
        className={({ isActive }) =>
          isActive ? "text-[rgb(2_128_123)] font-bold" : "text-gray-500"
        }
      >
        {lang == "en"
          ? contactusEn
          : lang == "ar"
          ? contactusAr
          : lang == "tr"
          ? contactusTr
          : contactusFr}
      </NavLink>
    </div>
  );
}

export default Navbar;
