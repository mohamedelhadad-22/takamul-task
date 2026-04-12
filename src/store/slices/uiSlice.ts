import { createSlice } from "@reduxjs/toolkit";

interface UIState {
  isMobileMenuOpen: boolean;
  isSearchOpen: boolean;
  isServicesDropdownOpen: boolean;
}

const initialState: UIState = {
  isMobileMenuOpen: false,
  isSearchOpen: false,
  isServicesDropdownOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
      if (state.isMobileMenuOpen) {
        state.isSearchOpen = false;
        state.isServicesDropdownOpen = false;
      }
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleSearch: (state) => {
      state.isSearchOpen = !state.isSearchOpen;
      if (state.isSearchOpen) {
        state.isMobileMenuOpen = false;
        state.isServicesDropdownOpen = false;
      }
    },
    closeSearch: (state) => {
      state.isSearchOpen = false;
    },
    setServicesDropdown: (state, action) => {
      state.isServicesDropdownOpen = action.payload;
    },
    closeAllOverlays: (state) => {
      state.isMobileMenuOpen = false;
      state.isSearchOpen = false;
      state.isServicesDropdownOpen = false;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  toggleSearch,
  closeSearch,
  setServicesDropdown,
  closeAllOverlays,
} = uiSlice.actions;

export default uiSlice.reducer;
