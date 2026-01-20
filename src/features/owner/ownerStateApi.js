import { apiSlice } from "../../app/apiSlice";

export const ownerStateApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    updateOwner: builder.mutation({
      query: (body) => {
        console.log(body);

        return {
          url: "/owner/update-profile",
          method: "POST",
          body: body,
        };
      },
    }),
    getOwnerProfile: builder.query({
      query: () => `/owner/get-profile`,
    }),
  }),
});

export const { useUpdateOwnerMutation, useGetOwnerProfileQuery } = ownerStateApi;
