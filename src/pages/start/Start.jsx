import React, { useEffect } from "react";

import { useGetStartPostsQuery } from "../../features/home/homeStateApi";

import HowToStartSection from "../../components/Start/HowToStartSection";
import HeroSection from "../../components/Start/HeroSection";
import GuestServices from "../../components/About/GuestServices";
import StepsBanner from "../../components/Start/StepsBanner";
import OwnerServices from "../../components/About/OwnerServices";
import Loading from "../../components/loadingSpinner/Loading";
import BlogSwiper from "../../components/Package/BlogSwiper";
import TestimonialsSlider from "../../components/home/TestimonialsSlider";
import PartnerCard from "../../components/home/PartnerCard";
function Start() {
  // Fetch home posts data
  const {
    data: howstart = [],
    isLoading,
    isFetching,
  } = useGetStartPostsQuery();
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <HowToStartSection howstart={howstart?.data?.howstart} />
      <HeroSection msg_owner={howstart?.data?.msg_owner} />{" "}
      <OwnerServices provide_owenr={howstart?.data?.provide_owenr} />
      <TestimonialsSlider testimonials={howstart?.data?.testimonials} />
      <BlogSwiper blogs={howstart?.data?.blogs} />
      {/* <GuestServices provide_guest={howstart?.data?.provide_guest} /> */}
      {/* <StepsBanner howhosting={howstart?.data?.howhosting} />{" "} */}
      <PartnerCard />
    </>
  );
}

export default Start;
