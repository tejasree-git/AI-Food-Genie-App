import { createSlice } from "@reduxjs/toolkit";

// Initial State
const initialState = {
  restaurants: [],
  count: 0,
  loading: false,
  error: null,

  showVegOnly: false,
  pureVegRestaurantsCount: 0,

  creating: false,
  createError: null,

  deleting: false,
  deleteError: null,
};

const restaurantSlice = createSlice({
  name: "restaurants",
  initialState,

  reducers: {
    // Get Restaurants
    getRestaurantsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },

    getRestaurantsSuccess: (state, action) => {
      state.loading = false;
      state.restaurants = action.payload.restaurants;
      state.count = action.payload.count;
    },

    getRestaurantsFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Create Restaurant
    createRestaurantRequest: (state) => {
      state.creating = true;
      state.createError = null;
    },

    createRestaurantSuccess: (state, action) => {
      state.creating = false;
      state.restaurants.push(action.payload);
      state.count += 1;
    },

    createRestaurantFail: (state, action) => {
      state.creating = false;
      state.createError = action.payload;
    },

    // Delete Restaurant
    deleteRestaurantRequest: (state) => {
      state.deleting = true;
      state.deleteError = null;
    },

    deleteRestaurantSuccess: (state, action) => {
      state.deleting = false;
      state.restaurants = state.restaurants.filter(
        (restaurant) => restaurant._id !== action.payload
      );
      state.count -= 1;
    },

    deleteRestaurantFail: (state, action) => {
      state.deleting = false;
      state.deleteError = action.payload;
    },

    // Sort By Ratings
    sortByRatings: (state) => {
      state.restaurants.sort((a, b) => b.ratings - a.ratings);
    },

    // Sort By Reviews
    sortByReviews: (state) => {
      state.restaurants.sort(
        (a, b) => b.numOfReviews - a.numOfReviews
      );
    },

    // Toggle Veg Only
    toggleVegOnly: (state) => {
      state.showVegOnly = !state.showVegOnly;
    },

    // Clear Errors
    clearError: (state) => {
      state.error = null;
      state.createError = null;
      state.deleteError = null;
    },
  },
});

export const {
  getRestaurantsRequest,
  getRestaurantsSuccess,
  getRestaurantsFail,

  createRestaurantRequest,
  createRestaurantSuccess,
  createRestaurantFail,

  deleteRestaurantRequest,
  deleteRestaurantSuccess,
  deleteRestaurantFail,

  sortByRatings,
  sortByReviews,
  toggleVegOnly,
  clearError,
} = restaurantSlice.actions;

export default restaurantSlice.reducer;