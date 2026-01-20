import { apiSlice } from "../../app/apiSlice";

export const clientStateApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    updatClient: builder.mutation({
      query: (body) => ({
        url: "/user/update-profile", //*register customer will return data and contain the token
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body,
      }),
    }),
    getClientProfile: builder.query({
      query: () => `/user/get-profile`,
    }),
  }),
});

export const { useUpdatClientMutation, useGetClientProfileQuery } =
  clientStateApi;
