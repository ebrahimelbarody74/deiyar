import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  lang: Cookies.get("lang") ? Cookies.get("lang") : "en",
  currency: Cookies.get("currency") ? Cookies.get("currency") : "BHD",

  // homePage: 1,
  menuDrawer: false,
  showSearch: false,
  modal: {
    isOpen: false,
    data: null,
  },
  // states for checkout modals
  openDeleteModal: false,
  // selectedDeletedAddress will hold selected address to delete
  // on click on delete btn in default address component or address list modal
  selectedDeleteAddress: null,
  // end of states for checkout modals
  listType: "grid",
  sliderView: false,
  countries: [],
  openBackDrop: false,
  searchMobile: false,
  webWidth: 85,
  // for selected category and sub category in categories with products page
  selectedCategory: null,
  selectedSubCategory: null,
  // for selected brand in brands with products page
  selectedBrand: null,
};

export const mainStateSlice = createSlice({
  name: "mainState",
  initialState,
  reducers: {
    setWebWidth: (state, action) => {
      state.webWidth = action.payload;
    },
    setLang: (state, action) => {
      Cookies.set("lang", action.payload, { expires: 360 });
      state.lang = action.payload;
    },
    getCountries: (state, action) => {
      state.countries = action.payload;
    },
    // setPageNum: (state, action) => {
    //   state.homePage = state.homePage + 1;
    // },
    // resetPageNum: (state) => {
    //   state.homePage = 1;
    // },
    setCurrency: (state, action) => {
      Cookies.set("currency", action.payload, { expires: 360 });
      state.currency = action.payload;
    },

    setListType: (state, action) => {
      state.listType = action.payload;
    },
    setSliderView: (state, action) => {
      state.sliderView = action.payload;
    },

    openModal: (state, action) => {
      state.modal = {
        isOpen: true,
        data: action.payload,
      };
    },
    closeModal: (state) => {
      state.modal = {
        isOpen: false,
        data: null,
      };
    },
    setMenuDrawer: (state, action) => {
      state.menuDrawer = action.payload;
    },
    // function for handle states of checkout modals
    setOpenDeleteModal: (state, action) => {
      state.openDeleteModal = action.payload;
    },

    setSeletedDeleteAddress: (state, action) => {
      state.selectedDeleteAddress = action.payload;
    },
    //End of function for handle states of checkout modals

    // for showing or hiding the dropDown search results
    setShowSearch: (state, action) => {
      state.showSearch = action.payload;
    },
    setBackDrop: (state, action) => {
      state.openBackDrop = action.payload;
    },
    setSearchMobile: (state, action) => {
      state.searchMobile = action.payload;
    },
    // for selected category and sub category in categories with products page
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    // setSelectedSubCategory: (state, action) => {
    //   state.selectedSubCategory = action.payload;
    // },
    // for selected brand in brands with products page
    setSelectedBrand: (state, action) => {
      state.selectedBrand = action.payload;
    },
  },
});

export const {
  setLang,
  getCountries,
  setMenuDrawer,
  setBackDrop,
  setDetailsDrawer,
  setShowSearch,
  setCurrency,
  setOpenDeleteModal,
  setSeletedDeleteAddress,
  // setPageNum,
  // resetPageNum,
  setListType,
  setSearchMobile,
  setSliderView,
  openModal,
  closeModal,
  setWebWidth,
  // for selected category and sub category in categories with products page
  setSelectedCategory,
  // setSelectedSubCategory,
  setSelectedBrand,
} = mainStateSlice.actions;

export default mainStateSlice.reducer;
