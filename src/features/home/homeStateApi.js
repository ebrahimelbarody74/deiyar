import { apiSlice } from "../../app/apiSlice";

export const homeStateApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHomePosts: builder.query({
      query: () => `/home`,
    }),
    getAboutPosts: builder.query({
      query: () => `/about`,
    }),
    getPackagePosts: builder.query({
      query: () => `/packages`,
    }),
    getStartPosts: builder.query({
      query: () => `/howstart`,
    }),
    getServicesPosts: builder.query({
      query: () => `/services`,
    }),
    sendPeople: builder.mutation({
      query: (body) => {
        return {
          url: "/people",
          method: "POST",
          body: body,
        };
      },
    }),
  }),
});

export const {
  useGetHomePostsQuery,
  useGetAboutPostsQuery,
  useGetPackagePostsQuery,
  useGetStartPostsQuery,
  useGetServicesPostsQuery,
  useSendPeopleMutation,
} = homeStateApi;
