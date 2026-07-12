// const express=require("express");
// const router=express.Router();
// //import the controller logic

// const {getAllRestaurants,getRestaurant}=require("../controller/restaurantcontroller");
// router.route("/").get(getAllRestaurants)
// router.route("/:storeId").get(getRestaurant)

// module.exports=router;

const express = require("express");
const router = express.Router({ mergeParams: true });

const {
  getAllRestaurants,
  createRestaurant,
  getRestaurant,
  deleteRestaurant,
} = require("../controller/restaurantcontroller");

const { protect } = require("../controller/authController");
const { authorizeRoles } = require("../middlewares/authorizeRoles");

const menuRoutes = require("./menu");

router
  .route("/")
  .get(getAllRestaurants)
  .post(protect, authorizeRoles("admin"), createRestaurant);

router
  .route("/:storeId")
  .get(getRestaurant)
  .delete(protect, authorizeRoles("admin"), deleteRestaurant);

router.use("/:storeId/menus", menuRoutes);

module.exports = router;
