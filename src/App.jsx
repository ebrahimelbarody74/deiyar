import Aos from "aos";
import "./App.css";
import "aos/dist/aos.css";
import { lazy, useEffect } from "react";
import RTL from "./utils/GlobalStyle";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";

import { useSelector } from "react-redux";
import Services from "./pages/services/Services";

const HomePage = lazy(() =>
  import(/* webpackChunkName: 'ProductInfoModal' */ "./pages/home/Home")
);
const About = lazy(() =>
  import(/* webpackChunkName: 'ProductInfoModal' */ "./pages/About/About")
);
const Package = lazy(() =>
  import(/* webpackChunkName: 'ProductInfoModal' */ "./pages/Package/Package")
);
const Start = lazy(() =>
  import(/* webpackChunkName: 'ProductInfoModal' */ "./pages/start/Start")
);

export default function App() {
  // const { lang, webWidth } = useSelector((state) => state.mainState);
  const { lang } = useSelector((state) => state.mainState);

  useEffect(() => {
    Aos.init({
      duration: 2000, // You can customize the duration
    });
  }, []);

  return (
    <RTL>
      {" "}
      <div
        // dir={"rtl" }
        dir={"rtl"}

        // className={`
        //    ${
        //      lang === "en" || location.pathname.match("/bh-en")
        //        ? "app font-serif w-full"
        //        : `app app__arabic font-tajwal w-full`
        //    }`}
      >
        <main
          className={`mx-auto w-full `}
          // className={`mx-auto w-full `}
          dir={"rtl"}
          // dir={"ltr"}
        >
          {" "}
          <Routes location={location}>
            {/* login routes */}
            {/* <Route element={<AuthRoutes />}>
              <Route
                path="/login"
                element={
                  <>
                    <Layout hideNav isLogin>
                      <LoginPage />
                    </Layout>
                  </>
                }
              />
            </Route> */}
            {["/"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Layout>
                    <HomePage />
                  </Layout>
                }
              />
            ))}{" "}
            {["/about"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Layout>
                    <About />
                  </Layout>
                }
              />
            ))}{" "}
            {["/services"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Layout>
                    <Services />
                  </Layout>
                }
              />
            ))}{" "}
            {["/packages"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Layout>
                    <Package />
                  </Layout>
                }
              />
            ))}{" "}
            {["/start"].map((path) => (
              <Route
                key={path}
                path={path}
                element={
                  <Layout>
                    <Start />
                  </Layout>
                }
              />
            ))}{" "}
          </Routes>
        </main>
      </div>
      {/* <Header />
     
      <Footer /> */}
    </RTL>
  );
}
