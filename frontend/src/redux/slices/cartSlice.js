import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  cartItems: [],
  restaurant: null,
  deliveryInfo: null,
};


const cartSlice = createSlice({

  name: "cart",

  initialState,

  reducers: {

    addItemToCart: (state, action) => {

      const item = action.payload;

      const existingItem = state.cartItems.find(
        (i) => i.foodItem._id === item.foodItem._id
      );


      if (existingItem) {

        existingItem.quantity += item.quantity;

      } else {

        state.cartItems.push(item);

      }

      state.restaurant = item.restaurant;

    },


    updateCartQuantity: (state, action) => {

      const { id, quantity } = action.payload;

      const item = state.cartItems.find(
        (i) => i.foodItem._id === id
      );

      if(item){
        item.quantity = quantity;
      }

    },


    removeItemFromCart: (state, action) => {

      state.cartItems =
        state.cartItems.filter(
          (item)=> item.foodItem._id !== action.payload
        );

    },


    clearCart:(state)=>{

      state.cartItems=[];
      state.restaurant=null;

    },


    saveDeliveryInfo:(state,action)=>{

      state.deliveryInfo = action.payload;

    },

    setCart:(state,action)=>{
      state.cartItems = action.payload.items || [];
      state.restaurant = action.payload.restaurant || null;
    }

  }

});


export const {
  addItemToCart,
  updateCartQuantity,
  removeItemFromCart,
  clearCart,
  saveDeliveryInfo,
  setCart

} = cartSlice.actions;


export default cartSlice.reducer;