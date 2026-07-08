import api from "../../utils/api";

import {
  getRestaurantsRequest,
  getRestaurantsSuccess,
  getRestaurantsFail,
  createRestaurantRequest,
  createRestaurantSuccess,
  createRestaurantFail,
  deleteRestaurantRequest,
  deleteRestaurantSuccess,
  deleteRestaurantFail,
} from "../slices/restaurantSlice";

// =======================
// Get All Restaurants
// =======================
export const getRestaurants = (keyword = "") => async (dispatch) => {
  try {
    dispatch(getRestaurantsRequest());

    const { data } = await api.get("/eats/stores", {
      params: { keyword },
    });

    console.log("Full API Response:", data);

    dispatch(
      getRestaurantsSuccess({
        restaurants: data.restaurants || [],
        count: data.count || 0,
      })
    );
  } catch (error) {
    console.error("Get Restaurants Error:", error);

    dispatch(
      getRestaurantsFail(
        error.response?.data?.message || error.message
      )
    );
  }
};

// =======================
// Create Restaurant
// =======================
export const createRestaurant = (restaurantData) => async (dispatch) => {
  try {
    dispatch(createRestaurantRequest());

    const { data } = await api.post("/eats/stores", restaurantData);

    console.log("Restaurant Created:", data);

    dispatch(createRestaurantSuccess(data));

    // Refresh restaurant list
    dispatch(getRestaurants());

    return data;
  } catch (error) {
    console.error("Create Restaurant Error:", error);

    dispatch(
      createRestaurantFail(
        error.response?.data?.message || error.message
      )
    );

    throw error;
  }
};

// =======================
// Delete Restaurant
// =======================
export const deleteRestaurant = (id) => async (dispatch) => {
  try {
    dispatch(deleteRestaurantRequest());

    await api.delete(`/eats/stores/${id}`);

    dispatch(deleteRestaurantSuccess(id));

    dispatch(getRestaurants());
  } catch (error) {
    console.error("Delete Restaurant Error:", error);

    dispatch(
      deleteRestaurantFail(
        error.response?.data?.message || error.message
      )
    );
  }
};