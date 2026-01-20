import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

// auth Slice for store the data into the state

const initialState = {
  user: Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null,
  token: Cookies.get("token") ? Cookies.get("token") : null,
  detailsLogin: null,
  logResult: null, // this for store the result of log login api token to send when verify otp,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action) => {
      const { data } = action.payload;
      Cookies.set("token", data.token, { expires: 30 });
      Cookies.set("user", JSON.stringify(data.user || data.owner), {
        expires: 30,
      });
      state.user = data.user || data.owner;
      state.token = data.token;
    },
    logoutUser: (state) => {
      Cookies.set(
        "token",
        {
          path: "",
          domain: "hayat-39186.web.app",
        },
        { expires: 0 }
      );
      Cookies.set(
        "token",
        {
          path: "",
          domain: "localhost",
        },
        { expires: 0 }
      );
      Cookies.set(
        "token",
        {
          path: "",
          domain: "hayat-39186.web.app",
        },
        { expires: 0 }
      );
      Cookies.set(
        "user",
        {
          path: "",
          domain: "hayat-39186.web.app",
        },
        { expires: 0 }
      );
      Cookies.set(
        "user",
        {
          path: "",
          domain: "localhost",
        },
        { expires: 0 }
      );
      Cookies.set(
        "user",
        {
          path: "",
          domain: "hayat-39186.web.app",
        },
        { expires: 0 }
      );
      Cookies.set(
        "selectedAddress",
        {
          path: "",
          domain: "hayat-39186.web.app",
        },
        { expires: 0 }
      );
      Cookies.set(
        "selectedAddress",
        {
          path: "",
          domain: "localhost",
        },
        { expires: 0 }
      );
      Cookies.set(
        "selectedAddress",
        {
          path: "",
          domain: "hayat-39186.web.app",
        },
        { expires: 0 }
      );
      Cookies.remove("user");
      Cookies.remove("token");
      Cookies.remove("selectedAddress");

      state.user = null;
      state.token = null;
    },
    //* this function for set the details of login like (country code, mobile number, otp, auth_type etc..)
    setDetailsLogin: (state, action) => {
      state.detailsLogin = action.payload;
    },

    setLogResult: (state, action) => {
      state.logResult = action.payload;
    },
    // *this function for clear the temporary data of login like  (country code, mobile number, otp, auth_type etc..) after login success
    clearLoginData: (state) => {
      state.detailsLogin = null;
      state.logResult = null;
    },
  },
});

export const {
  setUser,
  logoutUser,
  setDetailsLogin,
  setRecaptcha,
  setVerfication,
  setConfirmationResult,
  setLogResult,
  clearLoginData,
} = authSlice.actions;
