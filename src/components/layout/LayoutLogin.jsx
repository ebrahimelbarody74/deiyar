import { Suspense } from "react";
import Loading from "../loadingSpinner/Loading";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "../error-component/ErrorFallback";
import { useLocation } from "react-router";
// import { Toaster, toast, useToasterStore } from "react-hot-toast";

const LayoutLogin = ({ children }) => {
  const location = useLocation();
  // const { toasts } = useToasterStore();
  // TODO: remove this later

  // const TOAST_LIMIT = 1;
  // useEffect(() => {
  //   toasts
  //     .filter((t) => t.visible) // Only consider visible toasts
  //     .filter((_, i) => i >= TOAST_LIMIT) // Is toast index over limit?
  //     .forEach((t) => toast.dismiss(t.id)); // Dismiss – Use toast.remove(t.id) for no exit animation
  // }, [toasts]);

  return (
    <>
      <ErrorBoundary
        key={location?.pathname}
        resetKeys={location?.pathname}
        fallbackRender={ErrorFallback}
        onReset={(details) => {
          window?.location?.reload();
        }}
      >
        <Suspense fallback={<Loading />}>{children}</Suspense>
      </ErrorBoundary>
      {/* <Toaster /> */}
      <svg
        className="fixed bottom-0 left-0 right-0 -z-[5] opacity-95"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#DD2468"
          fillOpacity="1"
          d="M0,64L60,90.7C120,117,240,171,360,192C480,213,600,203,720,181.3C840,160,960,128,1080,128C1200,128,1320,160,1380,176L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        ></path>
      </svg>
    </>
  );
};

export default LayoutLogin;
