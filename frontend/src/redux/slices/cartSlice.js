//store cart items
//tarck restaurant info
//hgandle loading errors
//upadte cart on adding and removoi9ng items
//store delivery details

import { createSlice } from "@reduxjs/toolkit"
const initialState={
    cartItems:[],
    restaurant:{},
    loading:false,
    error:null
}

const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        cartRequest:(state)=>{
            state.loading=true;
        },
        cartSuccess:(state,action)=>{
            state.loading=false,
            state.cartItems=action.payload.items,
            state.restaurant=action.payload.restaurant
        },
        cartFail:(state,action)=>{
            state.loading=false,
            state.error=action.payload
        },
        updateCartSuccess:(state,action)=>{
            state.cartItems=action.payload.items
        },
        removeCartSuccess:(state,action)=>{
            state.cartItems=action.payload?.cart?.items||[]  //?. = optional value
        },
        clearCart:(state)=>{
            state.cartItems=[]
        },
        clearErrors:(state)=>{
            state.error=null   //to claer old error
        },
        saveDeliveryInfo:(state,action)=>{
            state.saveDeliveryInfo=action.payload
        }
    }
})
export const{
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
    clearCart,
    clearErrors,
    saveDeliveryInfo
}=cartSlice.actions;

export default cartSlice.reducer