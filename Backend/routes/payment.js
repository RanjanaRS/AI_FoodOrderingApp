const express = require("express");
const router = express.Router();
const authController = require("../controller/authController");

const {
  processPayment,
  sendStripeApi,
} = require("../controller/paymentcontroller");

router.route("/payment/process").post(authController.protect, processPayment);
router.route("/stripeapi").get(authController.protect, sendStripeApi);


module.exports = router;
