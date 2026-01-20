import { apiSlice } from "../../app/apiSlice";

export const mainStateApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCountries: builder.query({
      query: (lang) => `/countries?lang=${lang}`,
    }),
    getCurrencies: builder.query({
      query: (lang) => `/currencies?lang=${lang}`,
    }),
    // get home numbers like number for customers service and other numbers

    getHomeNumbers: builder.query({
      query: (lang) => `/settings?lang=${lang}`,
    }),
    // get seo data for the page like title, description, keywords
    getSeoData: builder.query({
      query: ({ id, type, lang }) =>
        `/seo_data?type=${type}&type_id=${id}&lang=${lang}`,
    }),
    // get seo url for the page like slug for example /bg-ar/slug or /bg-en/slug slug is the page name like brand or category or product
    // slug is the page name like brand or category or product example /bg-ar/solgar or /bg-en/skin-care
    getSEOUrl: builder.query({
      query: ({ lang, slug }) => `/seo_url?lang=${lang}&slug=${slug}`,
    }),
    // get locations like stores for the page locations
    getLocations: builder.query({
      query: ({ lang }) => `/stores?lang=${lang}`,
    }),
  }),
});

export const {
  useGetCountriesQuery,
  useGetCurrenciesQuery,
  useGetHomeNumbersQuery,
  useGetSeoDataQuery,
  useGetSEOUrlQuery,
  useGetLocationsQuery,
} = mainStateApi;
