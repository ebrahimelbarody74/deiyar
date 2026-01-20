import { configureStore } from "@reduxjs/toolkit";
// import { authSlice, logoutUser } from "../features/auth/authSlice";
// import {
//   cartState,
//   removeSelectedAddress,
// } from "../features/cartState/cartStateSlice";

import { setupListeners } from "@reduxjs/toolkit/query";
// import { offersStateSlice } from "../features/offers-state/offersStateSlice";
import { apiSlice } from "./apiSlice";
import { mainStateSlice } from "../features/mainState/mainStateSlice";
import { authSlice } from "../features/auth/authSlice";

// * This function middleware is responsible for catch the error globaly and if err.status from any api is === 401
// * then will dispatch logout action frm authSlice to clear all current data and redirect to login page
// * created this function to handle logout action if user is logged in in other device
// * then the current token will be expired and we need to logout user and clear all curren data and redirect to login page
const createGlobalErrorMiddleware = (store) => (next) => (action) => {
  // ... existing error handling logic
  if (action?.payload?.status === 401) {
    // console.log(store); // Should now log the store object
    // store.dispatch(logoutUser());
    // store.dispatch(removeSelectedAddress());
    // Clear all current queries data in store
  }

  return next(action);
};

const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authSlice.reducer,
    mainState: mainStateSlice.reducer,
    // cartState: cartState.reducer,
    // offersState: offersStateSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      apiSlice.middleware,
      createGlobalErrorMiddleware
    ),
});

export default store;

// optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
setupListeners(store.dispatch);
