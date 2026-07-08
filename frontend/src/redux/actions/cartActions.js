import api from "../../utils/api";

import {
  addItemToCart as addItem,
  updateCartQuantity as updateQuantity,
  removeItemFromCart as removeItem,
  setCart,
  clearCart,
} from "../slices/cartSlice";


// =======================
// ADD ITEM TO CART
// =======================
export const addItemToCart =
  (foodItem, restaurant, quantity = 1) =>
  async (dispatch) => {

    try {

      const { data } = await api.post(
        "/eats/cart/add-to-cart",
        {
          foodItemId: foodItem._id,
          restaurantId: restaurant._id || restaurant,
          quantity,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );


      // update redux after backend success
      dispatch(
        addItem({
          foodItem,
          restaurant,
          quantity,
        })
      );


    } catch (error) {

      console.log(
        "Add Cart Error:",
        error.response?.data || error.message
      );

    }
  };



// =======================
// UPDATE CART QUANTITY
// =======================
export const updateCartQuantity =
  (foodItemId, quantity) =>
  async (dispatch) => {

    try {

      await api.post(
        "/eats/cart/update-cart-item",
        {
          foodItemId,
          quantity,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );


      dispatch(
        updateQuantity({
          id: foodItemId,
          quantity,
        })
      );


    } catch (error) {

      console.log(
        "Update Cart Error:",
        error.response?.data || error.message
      );

    }
  };



// =======================
// REMOVE ITEM FROM CART
// =======================
export const removeItemFromCart =
  (foodItemId) =>
  async (dispatch) => {

    try {

      await api.delete(
        "/eats/cart/delete-cart-item",
        {
          data: {
            foodItemId,
          },
          headers: {
            "Content-Type": "application/json",
          },
        }
      );


      dispatch(
        removeItem(foodItemId)
      );


    } catch (error) {

      console.log(
        "Delete Cart Error:",
        error.response?.data || error.message
      );

    }
  };



// =======================
// FETCH CART
// =======================
export const fetchCartItems = () => async (dispatch) => {

  try {

    const { data } = await api.get(
      "/eats/cart/get-cart"
    );

    console.log("Cart From DB:", data);

    if (data.data) {
      dispatch(setCart(data.data));
    }

  } catch(error) {

    console.log(
      "Fetch Cart Error:",
      error.response?.data || error.message
    );

    // If cart not found (404), clear the local cart
    if (error.response?.status === 404) {
      dispatch(clearCart());
    }

  }

};