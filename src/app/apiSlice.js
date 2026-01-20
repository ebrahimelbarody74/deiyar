import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL, NASSER } from "../urls";

// *base query header auth
const baseQuery = fetchBaseQuery({
  // * base Api url
  baseUrl: BASE_URL,

  // * prepare headers to add token and other headers for api request in every request
  prepareHeaders: (headers, { getState }) => {
    // * get token from state
    const token = getState()?.auth?.token;
    const lang = getState()?.mainState?.lang;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    // console.log(getState());
    if (lang) {
      headers.set("Accept-Language", `${lang}`);
    }

    // headers.set("Nasser", NASSER);
    // headers.set("MOBILEOS", "REACT");

    // headers.set("APPVERSION", "1");
    headers.set("Content-Encoding", "gzip");
    headers.set("DCCOMICS", "95");
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQuery,
  endpoints: (builder) => ({}),
  refetchOnReconnect: true,
  tagTypes: ["cartDetails", "address", "reviewOrder", "profile"], // * tag types for invalidation and refetching
});
