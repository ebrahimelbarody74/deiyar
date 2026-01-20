import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useGetProfileQuery } from "../../features/auth/authApiSlice";

const HeaderCart = ({ inCheckout = false }) => {
  const { localCart } = useSelector((state) => state.cartState);
  const { token } = useSelector((state) => state.auth);
  // const { lang } = useSelector((state) => state.mainState);

  // * skip profile query if localCart is not empty
  // * to make revalidate after logged in and get a new cart data
  const { data: profile } = useGetProfileQuery(
    {},
    { skip: !token || localCart?.length > 0 }
  );

  // cart count for cart icon
  // Calculate the cart count
  const cartCount = useMemo(() => {
    // If the user is not logged in (no token)
    if (!token) {
      // Return the length of the local cart, or null if it doesn't exist
      return localCart?.length > 0 ? localCart?.length : null;
    }
    // If the user is logged in, return the cart count from the profile data
    // If profile data is not available, return null
    return profile?.data?.cart_count > 0 ? profile?.data?.cart_count : null;
  }, [localCart?.length, profile?.data?.cart_count, token]);

  return (
    <>
      <Link
        to="/cart"
        title="cart"
        className={`relative flex flex-col items-center hover:bg-gray-100 transition duration-300 mix-blend-multiply rounded-md cursor-pointer`}
      >
        <div className="min-w-[32px] min-h-[32px]">
          <img
            id="cart-icon"
            loading="lazy"
            src="/assets-react/cartbag.svg"
            alt="cart"
            className="max-w-[32px] w-full object-contain mix-blend-multiply opacity-70"
          />
        </div>
        {cartCount && (
          <div
            className={`absolute flex items-center justify-center 
                top-[20px] left-1/2 transform -translate-x-1/2 -translate-y-1/2
                z-[3] w-[16px] h-[16px] 
                text-neutral-900 text-[11px] sm:text-sm font-sans bg-[#FFD814] rounded-full`}
          >
            <small>{cartCount}</small>
          </div>
        )}
      </Link>
    </>
  );
};

export default HeaderCart;
