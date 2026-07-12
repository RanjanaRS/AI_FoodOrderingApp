const errorHandler=require("../utils/errorHandler")
const catchAsyncErrors = require("../middlewares/catchAsyncErrors")
const APIfeatures=require("../utils/apiFeatures")
const Restaurant=require("../models/restaurant")
const ErrorHandler = require("../utils/errorHandler")

//get all restaurant
//req from client=>restaurnat.find()=>apifeature=>execute query=>send response back to user

exports.getAllRestaurants=catchAsyncErrors(async(req,res,next)=>
{
    const apiFeatures=new APIfeatures(Restaurant.find(),req.query).search().sort()
    const restaurants=await apiFeatures.query
    res.status(200).json({
        status:"Success",
        count:restaurants.length,
        restaurants:restaurants
    })
})

//get restaurants by its id

exports.getRestaurant=catchAsyncErrors(async(req,res,next) =>{
 const restaurant=await Restaurant.findById(req.params.storeId);
 if(!restaurant){
    return next(new ErrorHandler("No Restaurant found with the ID",404))
 }
 res.status(200).json({
    status:"Success",
    data : restaurant
  })

})

//update

exports.createRestaurant = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.create(req.body);
  res.status(201).json({
    status: "success",
    data: restaurant,
  });
});

exports.deleteRestaurant = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.findByIdAndDelete(req.params.storeId);

  if (!restaurant)
    return next(new ErrorHandler("No document found with that ID", 404));

  res.status(204).json({
    status: "success",
  });
});
