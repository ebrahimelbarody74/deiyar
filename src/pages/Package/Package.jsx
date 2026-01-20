import React, { useEffect } from "react";

import { useGetPackagePostsQuery } from "../../features/home/homeStateApi";

import PackagesSection from "../../components/Package/PackagesSection";
import PackagesSection2 from "../../components/Package/PackagesSection2";
import Loading from "../../components/loadingSpinner/Loading";
import KnowManagement from "../../components/Package/KnowManagement";
import BlogSwiper from "../../components/Package/BlogSwiper";
import TestimonialsSlider from "../../components/home/TestimonialsSlider";
import PartnerCard from "../../components/home/PartnerCard";
function Package() {
  // Fetch home posts data
  const {
    data: packages = [],
    isLoading,
    isFetching,
  } = useGetPackagePostsQuery();
  useEffect(() => {
    // Scroll to the top of the page when the component mounts
    window.scrollTo(0, 0);
  }, []);
  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <PackagesSection packages={packages?.data?.packages} />
      <KnowManagement our_departments={packages?.data?.our_departments} />
      <TestimonialsSlider testimonials={packages?.data?.testimonials} />
      <BlogSwiper blogs={packages?.data?.blogs} /> <PartnerCard />
    </>
  );
}

export default Package;
