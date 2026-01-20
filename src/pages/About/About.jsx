import React, { useEffect } from "react";

import {
  useGetAboutPostsQuery,
  useGetHomePostsQuery,
} from "../../features/home/homeStateApi";

import AboutSection from "../../components/About/AboutSection";
import CouncilSection from "../../components/About/CouncilSection";
import OwnerServices from "../../components/About/OwnerServices";
import GuestServices from "../../components/About/GuestServices";
import StrategySection from "../../components/About/StrategySection";
import HeroSection from "../../components/About/HeroSection";
import Loading from "../../components/loadingSpinner/Loading";
import StatsSection from "../../components/home/StatsSection";
import WhyDiarAlnokhba from "../../components/home/WhyDiarAlnokhba";
import OrganizationalChart from "../../components/home/OrganizationalChart";
import TestimonialsSection from "../../components/Services/TestimonialsSection";
import ArabicRealEstateDesign from "../../components/home/ArabicRealEstateDesign";
import TestimonialsSlider from "../../components/home/TestimonialsSlider";
import BlogSwiper from "../../components/Package/BlogSwiper";
function About() {
  // Fetch home posts data
  const { data: about = [], isLoading, isFetching } = useGetAboutPostsQuery();
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);
  // const { data: homePosts = [] } = useGetHomePostsQuery();
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <ArabicRealEstateDesign about={about?.data?.about} />{" "}
      <StatsSection statistics={about?.data?.statistics} />
      <CouncilSection council_speech={about?.data?.council_speech} />
      <OrganizationalChart />
      <WhyDiarAlnokhba features={about?.data?.why} />
      {/* <OwnerServices provide_owenr={about?.data?.provide_owenr} />
       */}
      {/* <GuestServices provide_guest={about?.data?.provide_guest} />  */}
      <StrategySection strategies={about?.data?.strategies} />
      <HeroSection strategies={about?.data?.strategies} />
      {/* <TestimonialsSection /> */}
      <TestimonialsSlider testimonials={about?.data?.testimonials} />
      <BlogSwiper blogs={about?.data?.blogs} />
    </>
  );
}

export default About;
