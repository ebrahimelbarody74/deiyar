import { Link } from "react-router-dom";
import { CiMenuFries } from "react-icons/ci";
import { useDispatch } from "react-redux";
import { useCallback } from "react";
import { setMenuDrawer } from "../../features/mainState/mainStateSlice";

const HeaderLogo = ({}) => {
  return (
    <>
      <div className="flex items-center gap-2">
        <Link
          to={{
            pathname: "/",
            search: "",
          }}
          className="flex items-center "
          title="Nasser pharmacy"
          // md:flex md:max-w-[260px] lg:max-w-[290px] 3xl:max-w-[450px]
        >
          <div className="hidden md:block md:w-[100px] lg:w-[100px] 3xl:w-[350px] pb-1">
            <img
              className="object-contain h-full w-full"
              src={"/logo.png"}
              alt="hayat"
              loading="lazy"
            />
          </div>
          <div className=" block md:hidden bg-transparent aspect-w-12 aspect-h-5">
            <img
              className=" object-contain w-full "
              src={"/logomobile.png"}
              alt="hayat"
              loading="lazy"
              width={30}
            />
          </div>
        </Link>
      </div>
    </>
  );
};

export default HeaderLogo;
