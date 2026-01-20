import { apiSlice } from "../../app/apiSlice";

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    checkDevice: builder.mutation({
      query: (body) => ({
        url: `/auth/check-device`, //* check if device id is already verfied
        method: "POST",
        // credentials: "include",
        body: body,
      }),
      invalidatesTags: ["profile"],
    }),
    verifyUserOTP: builder.mutation({
      query: (body) => ({
        url: `/auth/otp-verify`, //*verify mobile no by OTP which is sent by firebase
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // credentials: "include",
        body: body,
      }),
      invalidatesTags: ["profile"],
    }),
    sendOtp: builder.mutation({
      query: (body) => ({
        url: "/otp/send", //*verify mobile no by OTP if auth type is !== firebase <= from countries api
        method: "POST",
        body: body,
      }),
    }),
    registerUser: builder.mutation({
      query: (body) => ({
        url: "/user/register", //*register customer will return data and contain the token
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body,
      }),
    }),
    registerOwner: builder.mutation({
      query: (body) => ({
        url: "/owner/register", //*register customer will return data and contain the token
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body,
      }),
    }),
    sendOtpToEmail: builder.query({
      query: (email) => `/auth/email-otp?email=${email}`, // * verify email by otp
    }),
    logLoginUser: builder.mutation({
      query: (body) => ({
        url: "/user/login", //*send log when verified
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: body,
      }),
    }),
    saveLog: builder.mutation({
      query: (body) => ({
        url: "/checkout/log", //*send log data  this take event and message and order_id <= optional
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: body,
      }),
    }),
    getProfile: builder.query({
      query: () => `/customer/get`,
      providesTags: ["profile"],
      // keepUnusedDataFor: 0.0002,
    }),
    editProfile: builder.mutation({
      query: (body) => ({
        url: "/customer/edit", //*send log data  this take event and message and order_id <= optional
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: body,
      }),
      invalidatesTags: ["profile"],
    }),
    changePhoto: builder.mutation({
      query: (body) => ({
        url: "/customer/change-image", //*send log data  this take event and message and order_id <= optional
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: body,
      }),
      invalidatesTags: ["profile"],
    }),
  }),
});

export const {
  useCheckDeviceMutation,
  useLogLoginUserMutation,
  useRegisterUserMutation,
  useRegisterOwnerMutation,
  useSendOtpMutation,
  useLazySendOtpToEmailQuery,
  useVerifyUserOTPMutation,
  useSaveLogMutation,
  useGetProfileQuery,
  useEditProfileMutation,
  useChangePhotoMutation,
} = authApiSlice;
