import api from "../../utils/api"

import {
    createOrderRequest,
    createOrderSuccess,
    createOrderFail,
    paymentRequest,
    paymentSuccess,
    paymentFail,
    myOrdersRequest,
    myOrdersSuccess,
    myOrdersFail,
    orderDetailsRequest,
    orderDetailsSuccess,
    orderDetailsFail
} from "../slices/orderSlice"

//create order
export const createOrder = (session_id) => async (dispatch) => {
  try {
    console.log("🚀 Creating order...");
    console.log("Session ID:", session_id);

    dispatch(createOrderRequest());

    const { data } = await api.post(
      "/eats/orders/new",
      { session_id },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Order Response:", data);

    dispatch(createOrderSuccess(data));
  } catch (error) {
    console.log("❌ Create Order Error:", error.response || error);
    dispatch(createOrderFail(error.response?.data?.message));
  }
};


//payment
export const payment = (items,restaurant) => async(dispatch) =>{
    try{

        dispatch(paymentRequest());
        const {data} = await api.post("/payment/process",{items, restaurant},
            {
                headers:{
                    "Content-Type": "application/json"
                }
            }
        )

        if(data.url){
            window.location.assign(data.url)
        }

        dispatch(paymentSuccess())

    }catch(error)
    {
       dispatch(paymentFail(error.response?.data?.message))
    }
}

//my orders
export const myOrders = () => async(dispatch) =>{
    try{

        dispatch(myOrdersRequest());
       const { data } = await api.get("/eats/orders/me/myOrders");

        dispatch(myOrdersSuccess(data.orders))

    }catch(error)
    {
       dispatch(myOrdersFail(error.response?.data?.message))
    }
}

//orderDetails
export const getOrderDetails = (id) => async(dispatch) =>{
    try{

        dispatch(orderDetailsRequest());
        const {data} = await api.get(`/eats/orders/${id}`)

        dispatch(orderDetailsSuccess(data.order))

    }catch(error)
    {
       dispatch(orderDetailsFail(error.response?.data?.message))
    }
}

