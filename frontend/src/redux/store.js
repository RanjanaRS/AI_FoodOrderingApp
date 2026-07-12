import { configureStore } from "@reduxjs/toolkit";   
import restaurantReducer from "./slices/restaurantSlice";  
 import menuReducer from "./slices/menuSlice";
import  userReducer from "./slices/userSlice";
import cartReducer from "./slices/cartSlice";
import orderReducer from "./slices/orderSlice"
//centralized store to manage in one place  like a kitchen in restaurant

const store = configureStore({
    reducer : {
        restaurants : restaurantReducer,
        menus: menuReducer,
     user:userReducer  ,  //user is the nickname 
            cart:cartReducer,
        order:orderReducer
    }
})
export default store;