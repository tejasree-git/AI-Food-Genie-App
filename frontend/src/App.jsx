import React, { useEffect } from "react";

import "./App.css";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import { useDispatch } from "react-redux";

import Home from "./Components/Home";
import Header from "./Components/layout/Header";
import Footer from "./Components/layout/Footer";

import Menu from "./Components/Menu";

import Login from "./Components/user/Login";
import Register from "./Components/user/Register";
import Profile from "./Components/user/Profile";
import UpdateProfile from "./Components/user/UpdateProfile";

import ForgotPassword from "./Components/user/Forgotpassword";
import NewPassword from "./Components/user/NewPassword";

import Cart from "./Components/cart/Cart";
import OrderSuccess from "./Components/cart/OrderSuccess";

import ListOrders from "./Components/order/ListOrders";
import OrderDetails from "./Components/order/OrderDetails";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { loadUser } from "./redux/actions/userActions";


// 404 PAGE
function NotFound() {
  const location = useLocation();

  return (
    <h1 style={{ color: "red" }}>
      Page Not Found: {location.pathname}
    </h1>
  );
}


function App() {

  console.log("FOOD GENIE APP LOADED");

  const dispatch = useDispatch();


  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);


  return (
    <Router>

      <div className="App">

        <ToastContainer />

        <Header />


        <div className="container container-fluid">

          <Routes>

            {/* HOME */}
            <Route
              path="/"
              element={<Home />}
            />


            <Route
              path="/eats/stores/search/:keyword"
              element={<Home />}
            />


            {/* RESTAURANT MENU */}
            <Route
              path="/eats/stores/:id/menus"
              element={<Menu />}
            />


            {/* USER ROUTES */}

            <Route
              path="/users/login"
              element={<Login />}
            />

            <Route
              path="/users/signup"
              element={<Register />}
            />

            <Route
              path="/users/me"
              element={<Profile />}
            />

            <Route
              path="/users/me/update"
              element={<UpdateProfile />}
            />

            <Route
              path="/users/forgetPassword"
              element={<ForgotPassword />}
            />

            <Route
              path="/users/resetPassword/:token"
              element={<NewPassword />}
            />


            {/* CART */}

            <Route
              path="/cart"
              element={<Cart />}
            />


            <Route
              path="/success"
              element={<OrderSuccess />}
            />


            {/* ORDERS */}

   
 
<Route
  path="/eats/orders"
  element={<ListOrders />}
/>


            <Route
              path="/eats/orders/:id"
              element={<OrderDetails />}
            />


            {/* TEST */}

            <Route
              path="/test"
              element={
                <h1 style={{ color: "red" }}>
                  TEST PAGE
                </h1>
              }
            />


            {/* 404 */}

            <Route
              path="*"
              element={<NotFound />}
            />


          </Routes>

        </div>


        <Footer />

      </div>

    </Router>
  );
}


export default App;