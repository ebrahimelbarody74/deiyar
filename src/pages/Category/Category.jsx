import React from "react";
import PricingSection from "../../components/home/PerfectPlan";
import PageInfo from "../../components/pageInfo/PageInfo";
import CategoryBox from "../../components/cards/Category";
import { useGetCategoryPostsQuery } from "../../features/home/homeStateApi";
import Loading from "../../components/loadingSpinner/Loading";
function Category() {
  const {
    data: categories = [],
    isLoading,
    isFetching,
  } = useGetCategoryPostsQuery();

  if (categories?.length == 0 && isLoading) {
    return <Loading />;
  }
  return (
    <>
      <PageInfo
        title={"Shop by Categories"}
        desc={
          "Discover exclusive discounts across a wide range of categories. Whether you're looking for we've got deals tailored to your needs. Explore our categories and start saving on what you love most!"
        }
      />
      <div className="relative px-2 md:py-12 lg:px-8 h-full">
        <div className=" py-6 md:px-6">
          <div className="w-full flex align-center justify-between mb-3 md:mb-8">
            <h4 className="md:text-xl font-semibold">All Categories</h4>
          </div>

          {/* Using grid to adapt based on screen size */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-2 md:gap-3 md:gap-10">
            {categories?.data?.map((category, index) => (
              <CategoryBox index={index} category={category} />
            ))}
          </div>
        </div>
      </div>

      <PricingSection />
    </>
  );
}

export default Category;
