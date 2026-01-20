import { Suspense, lazy, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import Header from "../header/Header";
import Loading from "../loadingSpinner/Loading";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "../error-component/ErrorFallback";
import { useLocation, useNavigate } from "react-router";
import { Toaster, toast, useToasterStore } from "react-hot-toast";
import Footer from "../footer/Footer";
// const ProductInfoModal = lazy(() =>
//   import(/* webpackChunkName: 'ProductInfoModal' */ "../modal/ProductInfoModal")
// );

const Layout = ({ children, hideFooter = false, isLogin = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toasts } = useToasterStore();

  // console.log(location);
  const TOAST_LIMIT = 1;
  useEffect(() => {
    if (Array.isArray(toasts)) {
      // Add this check
      toasts
        .filter((t) => t.visible) // Only consider visible toasts
        .filter((_, i) => i >= TOAST_LIMIT) // Is toast index over limit?
        .forEach((t) => toast.dismiss(t.id)); // Dismiss – Use toast.remove(t.id) for no exit animation
    }

    // toasts
    //   .filter((t) => t.visible) // Only consider visible toasts
    //   .filter((_, i) => i >= TOAST_LIMIT) // Is toast index over limit?
    //   .forEach((t) => toast.dismiss(t.id)); // Dismiss – Use toast.remove(t.id) for no exit animation
  }, [toasts]);

  useEffect(() => {
    // Check if pathname does not include "/order-callback" and required query parameters are present
    const shouldRedirect =
      !location.pathname.includes("/order-callback") &&
      searchParams.has("order_id") &&
      searchParams.has("status") &&
      searchParams.has("message") &&
      searchParams.has("token");
    if (!shouldRedirect) return;
    navigate({
      pathname: "/order-callback",
      search: location.search,
    });
  }, [location?.pathname, location?.search, navigate, searchParams]);

  // useEffect(() => {
  //   const script = document.createElement("script");
  //   script.src =
  //     "https://service.moic.gov.bh/efada/seal/eCRSeal.ashx?s=nasserpharmacy.com&sz=1";
  //   script.async = true;
  //   document.body.appendChild(script);

  //   return () => {
  //     document.body.removeChild(script); // Cleanup on unmount
  //   };
  // }, []);
  return (
    <>
      {/* header */}
      {isLogin ? <></> : <Header />}

      <ErrorBoundary
        key={location?.pathname}
        resetKeys={location?.pathname}
        fallbackRender={ErrorFallback}
        onReset={(details) => {
          window?.location?.reload();
        }}
      >
        <Suspense fallback={<Loading />}>
          <div className="min-h-screen">{children}</div>
          {/* footer */}
          {hideFooter ? null : (
            <>
              <Footer />
            </>
          )}
          {/* product info modal or any other modal related to products */}
          {/* <ProductInfoModal /> */}
        </Suspense>
      </ErrorBoundary>

      {/* toast */}
      <Toaster />
    </>
  );
};

export default Layout;
