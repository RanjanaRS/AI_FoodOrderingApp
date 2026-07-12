//fetch cart
//add items
//update quantity
//remove items
//handle loading and errors

import api from "../../utils/api";
import {
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
} from "../slices/cartSlice"

export const fetchCartItems=()=>async(dispatch)=>{
    try{
        dispatch(cartRequest());
        const {data}=await api.get("/v1/eats/cart/get-cart")   //getcart in cart.js
        dispatch(cartSuccess(data.data))
        console.log("Cart api ",data.data)  //for checking purpose
     }
     catch(error){
        dispatch(cartFail(error.response?.data?.message))
     }
}

//add cart items =>id taken to minimise space it automatically fetch whole Item
 //like fooditemsid ,restaurant Id,quantity

 export const addItemToCart=(foodItemId,restaurantId,quantity)=>async(dispatch,getState)=>{
  try{
    dispatch(cartRequest());
    const {user}=getState().user;
    const {data}=await api.post("/v1/eats/cart/add-to-cart",{
     
    userId:user._id,
    foodItemId,
    restaurantId,
    quantity
    })
     console.log("ADD TO CART RESPONSE:", data)
   dispatch(cartSuccess(data.cart))
  }catch(error){
   dispatch(cartFail(error.response?.data?.message))
  }
 }

 //update cart quantity

  export const updateCartQuantity=(foodItemId,quantity)=>async(dispatch,getState)=>{
  try{
    dispatch(cartRequest());
    const {user}=getState().user;
    const {data}=await api.post("/v1/eats/cart/update-cart-item",{
    userId:user._id,
    foodItemId,
    quantity
    })
   dispatch(updateCartSuccess(data.cart))
  }catch(error){
   dispatch(cartFail(error.response?.data?.message))
  }
 }

 //remove item from cart

 
  export const removeItemFromCart=(foodItemId)=>async(dispatch,getState)=>{
  try{
    dispatch(cartRequest());
    const {user}=getState().user;
    const {data}=await api.delete("/v1/eats/cart/delete-cart-item",{
     data:{
        userId:user._id,
        foodItemId
     }
    })
   dispatch(removeCartSuccess(data))
  }catch(error){
   dispatch(cartFail(error.response?.data?.message))
  }
 }
//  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
//groq is  a cloud based AI  free platform that provides fast API access to large language models  with low latency
//devs sends prompt to groq
//groq runs the selected model and return AI generated response