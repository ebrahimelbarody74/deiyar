import React, { lazy, Suspense, useCallback, useEffect } from "react";
import { Drawer } from "@mui/material";
import { AiOutlineClose } from "react-icons/ai";

import { useSelector } from "react-redux";
import Loading from "../loadingSpinner/Loading";
import { useDispatch } from "react-redux";
import { setMenuDrawer } from "../../features/mainState/mainStateSlice";
import img from "../../assets/Frame 1171275927 1 (1).png";
import { NavLink } from "react-router-dom";
import Auth from "../auth/Auth";
// const MenuContent = lazy(() =>
//   import(/* webpackChunkName: 'MenuContent' */ "./MenuContent")
// );

const MenuDrawer = () => {
  const { lang, menuDrawer } = useSelector((state) => state.mainState);
  const dispatch = useDispatch();

  useEffect(() => {
    // const body = document.body;
    const preventDefault = (e) => e.preventDefault(); // Moved outside the if block
    const root = document.getElementById("root");
    if (menuDrawer) {
      // body.style.overflow = "hidden"; // Disable body scroll
      root.style.overflow = "hidden";
      root.addEventListener("touchmove", preventDefault, { passive: false });
    } else {
      // body.style.overflow = "unset"; // Ensure overflow is set to auto when drawer is closed
      root.style.overflow = "unset";
      root.removeEventListener("touchmove", preventDefault);
    }

    return () => {
      // body.style.overflow = "auto"; // Cleanup to ensure overflow is reset
      root.style.overflow = "unset";
      root.removeEventListener("touchmove", preventDefault);
    };
  }, [menuDrawer]);
  //  handle click to close the menu drawer
  const handleClick = useCallback(() => {
    dispatch(setMenuDrawer(false));
  }, [dispatch]);

  return (
    <>
      <Drawer
        dir={lang === "ar" ? "rtl" : "ltr"}
        onClose={() => dispatch(setMenuDrawer(false))}
        classes={{
          paperAnchorLeft: "md:w-[45vw] w-[80%] max-w-[500px]",
          paperAnchorRight: "md:w-[45vw] w-[80%] max-w-[500px]",
        }}
        open={Boolean(menuDrawer)} // Ensures a boolean value
        anchor={lang === "ar" ? "right" : "left"}
        transitionDuration={{ enter: 400, exit: 400 }}
      >
        <Suspense fallback={<Loading />}>
          <div className="p-4">
            <div className="flex w-full items-center justify-center">
              <img src={"/logo.png"} alt="" className="w-25 py-3 h-auto" />
            </div>
            <ul className="space-y-4 mt-8">
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  to={"/"}
                  onClick={handleClick}
                >
                  Home{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/stores"}
                >
                  Stores{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/categories"}
                >
                  Categories{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/packages"}
                >
                  Packages{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/privacy"}
                >
                  Privacy{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/how-use"}
                >
                  How to use{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/about"}
                >
                  About us{" "}
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={({ isActive }) =>
                    isActive
                      ? "text-[rgb(2_128_123)] font-bold text-xl"
                      : "text-gray-500 font-bold text-xl"
                  }
                  onClick={handleClick}
                  to={"/contact"}
                >
                  Contact us{" "}
                </NavLink>
              </li>
            </ul>
            <div className="flex md:hidden items-center flex-col mt-8  gap-2  xl:gap-3">
              <Auth />
            </div>
          </div>
        </Suspense>
      </Drawer>
      {menuDrawer && (
        <button
          className={`fixed top-4 z-[100000] p-2 rounded-full bg-white hover:bg-gray-200 transition-colors duration-300 ${
            lang === "ar"
              ? "left-[20px] animate-sliderightFast"
              : "right-[20px] animate-slideleftFast"
          }`}
          onClick={() => dispatch(setMenuDrawer(false))}
          aria-label="Close menu" // Accessibility improvement
          onTouchEnd={() => dispatch(setMenuDrawer(false))} // Handle touch events
        >
          <AiOutlineClose className="text-xl text-black" />
        </button>
      )}
    </>
  );
};

export default MenuDrawer;
