import { useDispatch, useSelector } from "react-redux";
import enLogo from "../../assets/flag-um-svgrepo-com 1.svg";
import { MdOutlineArrowDropDown } from "react-icons/md";

import { useCallback } from "react";
import {
  setLang,
  setMenuDrawer,
} from "../../features/mainState/mainStateSlice";
import menuImg from "../../assets/system-uicons_side-menu.svg";
import Auth from "../auth/Auth";
import userImage from "../../assets/avatar-7.jpg (2).png";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
const HeaderTopIcons = ({ inMenu }) => {
  const dispatch = useDispatch();
  const { lang, menuDrawer } = useSelector((state) => state.mainState);
  const { user } = useSelector((state) => state.auth);
  const [t, i18n] = useTranslation();

  const openMenu = useCallback(() => {
    dispatch(setMenuDrawer(true));
  }, [dispatch]);

  const changeLanguage = useCallback(
    (lang) => {
      // Close the menu drawer if it is open
      if (menuDrawer) {
        dispatch(setMenuDrawer(false));
      }

      // Toggle between 'en' and 'ar' languages
      const newLang = lang;
      i18n.changeLanguage(lang); // Dispatch action to update language in the Redux store

      // const path = pathname;
      // Check if the current path includes '/bh-' (likely a Bahrain-specific route)
      // if (path.includes("/bh-")) {
      //   // Replace the language code in the URL
      //   const newPath = path.replace(
      //     new RegExp(`bh-${lang}`, "g"),
      //     `bh-${newLang}`
      //   );
      //   // Navigate to the new path with updated language code
      //   navigate(newPath);
      // }
      // if the change lang btn is in the menu drawer, we need to reload the page after the language is changed after 500ms to
      // make the animation of the drawer finish then the page will reload
      if (inMenu) {
        const timeout = setTimeout(() => {
          dispatch(setLang(newLang));
          window.location.reload();
        }, 500);
        return () => clearTimeout(timeout);
      } else {
        dispatch(setLang(newLang));
        window.location.reload();
        return;
      }
    },
    [dispatch, inMenu, lang, menuDrawer]
  );
  console.log(user);
  return (
    <>
      <div className="flex items-center self-end gap-2  xl:gap-3 ">
        {" "}
        <div className="hidden md:flex items-center  gap-2  xl:gap-3">
          <Auth />
        </div>{" "}
        <div className="flex">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className=" bg-[#fff] border-0 shadow-none m-1 btn-sm flex items-center gap-1"
            >
              <img src={enLogo} className="w-[25px]" /> <span> En</span>
              <MdOutlineArrowDropDown />
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-50 w-52 p-2 shadow"
            >
              <li onClick={() => changeLanguage("ar")}>
                <a>Arabic</a>
              </li>
              <li onClick={() => changeLanguage("en")}>
                <a>English</a>
              </li>
              <li onClick={() => changeLanguage("tr")}>
                <a>Turkish</a>
              </li>{" "}
              <li onClick={() => changeLanguage("fr")}>
                <a>French</a>
              </li>
            </ul>
          </div>
        </div>{" "}
        {user && (
          <Link to={user.type == "user" ? "/client-profile" : "/owner-profile"}>
            <img src={userImage} alt="" className="h-12" />
          </Link>
        )}
        <button
          className="py-1  rounded-lg cursor-pointer xl:hidden flex items-center"
          onClick={openMenu}
        >
          <img src={menuImg} alt="" className="h-12" />
        </button>
      </div>
    </>
  );
};

export default HeaderTopIcons;
