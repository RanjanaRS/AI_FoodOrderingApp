import api from "../../utils/api"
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

      
}from "../slices/restaurantSlice"

//get  => here ui got triggereed request is callled then api called if any issue go to
//catch block and throw error  else go to dispatch and show restaurtant successfully

export const getRestaurants =(keyword="") => async(dispatch)=>{
    try{
        dispatch(getRestaurantsRequest());
      const {data}=await api.get(`/v1/eats/stores?keyword=${keyword}`);
       dispatch(getRestaurantsSuccess({
        restaurants:data.restaurants,
        count:data.count
       }))
    }
        catch(error){
            dispatch(getRestaurantsFail(error.response?.data.message||error.message))
        }
    
}

//create =>data.data =data storing inside data

export const createRestaurant=(restaurantData)=>async(dispatch)=>{
    try{
        dispatch(createRestaurantRequest())
        const{data}=await api.post("/v1/eats/stores",restaurantData)
        console.log("Restaurants API:", data);
      dispatch(createRestaurantSuccess(data.data));
    }
    catch(error){
        dispatch(createRestaurantFail(error.response?.data.message||error.message))
    }
}

//delete  => backtick(`) since id is dynamic not fixed varies for each restauarnt


export const deleteRestaurant=(id)=>async(dispatch)=>{
    try{
        dispatch(deleteRestaurantRequest())
       await api.delete(`/v1/eats/stores/${id}`)
      dispatch(deleteRestaurantSuccess(id));
    }
    catch(error){
        dispatch(deleteRestaurantFail(error.response?.data.message||error.message))
    }
}






























