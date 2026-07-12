import {createSlice} from "@reduxjs/toolkit"  //SLICE MANGES ONE SPECIFIC PART OF RESTAURANT - HERE restaurant   
//redux for connnceting frontend and backend

//initial states

const initialState={
    restaurants:[],
    count:0,
    loading:false,
    error:null,
    showVegOnly:false,
    pureVegRestaurantsCount:0,
    creating:false, 
    createError:null,  //to create operational errors
    deleting:false ,  // to show loading during deleting restaurants
    deleteError:null //toshow delete operation errors
}

const restaurantSlice=createSlice({
    name:"restaurants",
    initialState,
    reducers:
    {
        //get restaurant request,success,failure  =>getRestaurantsRequest action reducer name 
        getRestaurantsRequest:(state)=>{
            state.loading = true   //chnged to true 
        },
        getRestaurantsSuccess:(state,action)=>
        {
            state.loading=false   //after retrieved loading stops
          state.restaurants=action.payload.restaurants,   //store restaurants list
          state.count=action.payload.count ;  //store all  restaurnts count
        },
        getRestaurantsFail:(state,action)=>
        {
            state.loading=false,
            state.error=action.payload
        },

        //create part for admin purpose
        createRestaurantRequest:(state)=>
        {
            state.creating=true
        },
        createRestaurantSuccess:(state,action)=>{
            state.creating=false,
            state.restaurants.push(action.payload),
            state.count= state.count+1
        },
        createRestaurantFail:(state,action)=>{
            state.creating=false,
            state.createError=action.payload
        },

        //delete 

         deleteRestaurantRequest:(state)=>
        {
            state.deleting=true
        },
        deleteRestaurantSuccess:(state,action)=>{
            state.deleting=false,
            state.restaurants= state.restaurants.filter(
                (restaurant)=>restaurant._id!==action.payload    //matched ones will get deleted
            )
            state.count= state.count-1
        },
      deleteRestaurantFail:(state,action)=>{
            state.deleting=false,
            state.deleteError=action.payload
        },
        //sort by rating highly rated comes first here a & b are compared each

        sortByRatings:(state)=>{
             state.restaurants.sort((a,b)=>b.ratings-a.ratings)
        },
       //sort by reviews
       sortByReviews:(state)=>{
         state.restaurants.sort((a,b)=>b.numOfReviews-a.numOfReviews)
       },

       //toggle = switching btwn 2 words
       toggleVegOnly:(state)=>{
            state.showVegOnly=!state.showVegOnly
       },
       clearError:(state)=>{
        state.error=null   //to clear old errors ang give new error if exists
     }
    }
})

export const{
    getRestaurantsRequest,
    getRestaurantsSuccess,
    getRestaurantsFail,

    createRestaurantRequest,
    createRestaurantSuccess,
    createRestaurantFail,

    deleteRestaurantRequest,
     deleteRestaurantSuccess,
      deleteRestaurantFail,

      sortByRatings,
      sortByReviews,
    toggleVegOnly,
      clearError
}=restaurantSlice.actions

export default restaurantSlice.reducer
















