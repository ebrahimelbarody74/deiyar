import React, { useEffect } from "react";

import { useGetHomePostsQuery } from "../../features/home/homeStateApi";
import HeroSection from "../../components/home/HeroSection";
import AboutUs from "../../components/home/AboutUs";
import StatsSection from "../../components/home/StatsSection";
import WhyDiarAlnokhba from "../../components/home/WhyDiarAlnokhba";
import ServicesSection from "../../components/home/ServicesSection";
import Loading from "../../components/loadingSpinner/Loading";
import ArabicRealEstateDesign from "../../components/home/ArabicRealEstateDesign";
import ArabicServicesSection from "../../components/home/ArabicServicesSection";
import ArabicServicesSectionTwo from "../../components/home/ArabicServicesSection2";
import GuestServices from "../../components/About/GuestServices";
import StepsBannerImage from "../../components/home/StepsBannerImage";
import OwnerServices from "../../components/About/OwnerServices";
import ComparisonTable from "../../components/home/ComparisonTable";
import ListingsWithFilter from "../../components/home/ListingsWithFilter";
import TestimonialsSlider from "../../components/home/TestimonialsSlider";
import PartnerCard from "../../components/home/PartnerCard";
import BlogSwiper from "../../components/Package/BlogSwiper";
function Home() {
  // Fetch home posts data
  const {
    data: homePosts = [],
    isLoading,
    isFetching,
  } = useGetHomePostsQuery();
  // useEffect(() => {
  //   // Scroll to the top of the page when the component mounts
  //   window.scrollTo(0, 0);
  // }, []);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <HeroSection hero={homePosts?.data?.hero} />
      <ArabicRealEstateDesign about={homePosts?.data?.about} />
      <StatsSection statistics={homePosts?.data?.statistics} />
      <ArabicServicesSection services={homePosts?.data?.services} />
      {/* <ArabicServicesSectionTwo /> */}
      <GuestServices provide_guest={homePosts?.data?.provide_guest} />
      <StepsBannerImage howhosting={homePosts?.data?.howhosting} />
      <OwnerServices provide_owenr={homePosts?.data?.provide_owenr} />
      <ComparisonTable />
      <ListingsWithFilter data={homePosts?.data?.units} />
      <TestimonialsSlider testimonials={homePosts?.data?.testimonials} />
      <BlogSwiper blogs={homePosts?.data?.blogs} />
      <PartnerCard />
      {/* <AboutUs how_we_are={homePosts?.data?.how_we_are} />
      <ServicesSection services={homePosts?.data?.services} />
      <WhyDiarAlnokhba features={homePosts?.data?.features} /> */}
    </>
  );
}

export default Home;
