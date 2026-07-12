import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./Components/Home";
import Header from "./Components/layout/Header";
import Footer from "./Components/layout/Footer";
import Menu from "./Components/Menu";
import store from "./redux/store";
// ✅ Correct
import Login from "./Components/layout/order/user/Login";
import Register from "./Components/layout/order/user/Register";
import Profile from "./Components/layout/order/user/Profile";
import UpdateProfile from "./Components/layout/order/user/UpdateProfile";

import Cart from "./Components/cart/Cart";

import OrderSuccess from "./Components/cart/OrderSuccess";
import ListOrders from "./Components/layout/order/ListOrders";
import OrderDetails from "./Components/layout/order/OrderDetails";


function App() {


  return (
    <>
      <ToastContainer />
      <Router>
        <div className="App">
          <Header />
          <div className="container container-fluids">
            <Routes>
              <Route path="/" element={<Home />} exact />
              <Route
                path="/eats/stores/search/:keyword"
                element={<Home />}
                exact
              />
              <Route path="/eats/stores/:id/menus" element={<Menu />} />
<Route path="/users/login" element={<Login />} />
<Route path="/users/register" element={<Register />} />
<Route path="/users/profile" element={<Profile />} />
<Route path="/users/profile/update" element={<UpdateProfile />} />

<Route path="/cart" element={<Cart />} />

<Route path="/orders/success" element={<OrderSuccess />} />
<Route path="/orders/me" element={<ListOrders />} />
<Route path="/orders/:id" element={<OrderDetails />} />
              
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </>
  );
}

export default App;
