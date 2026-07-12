const express=require("express");
const router=express.Router();
//import the controller logic

const authController=require("../controller/authController");
console.log(authController);
//msg is send so post method

router.post("/signup",authController.signup)     //signupof authcontroller
router.post("/login",authController.login)

//update:
// router.post("/forgetPassword", authController.forgotPassword);
router.patch("/resetPassword/:token", authController.resetPassword);

router.route("/logout").get(authController.logout);

router.route("/me").get(authController.protect, authController.getUserProfile);
router
  .route("/password/update")
  .put(authController.protect, authController.updatePassword);
router
  .route("/me/update")
  .put(authController.protect, authController.updateProfile);
  
module.exports=router