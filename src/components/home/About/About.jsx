import React from "react";

import {
  useGetAboutPostsQuery,
  useGetHomePostsQuery,
} from "../../features/home/homeStateApi";
import HeroSection from "../../components/home/HeroSection";
import AboutUs from "../../components/home/AboutUs";
import StatsSection from "../../components/home/StatsSection";
import WhyDiarAlnokhba from "../../components/home/WhyDiarAlnokhba";
import ServicesSection from "../../components/home/ServicesSection";
function About() {
  // Fetch home posts data
  const {
    data: about = [],
    isLoading,
    isFetching,
  } = useGetAboutPostsQuery();

  return (
    <>
      <HeroSection hero={about?.data?.hero} />
      <AboutUs how_we_are={about?.data?.how_we_are} />
      <StatsSection statistics={about?.data?.statistics} />
      <ServicesSection services={about?.data?.services} />
      <WhyDiarAlnokhba features={about?.data?.features} />
    </>
  );
}

export default About;
