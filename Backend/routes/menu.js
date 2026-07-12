

const express = require("express");
const router = express.Router({ mergeParams: true });
const {
  getAllMenus,
  createMenu,
  deleteMenu,
  addItemToMenu,
} = require("../controller/menuController");

const { protect } = require("../controller/authController");
const { authorizeRoles } = require("../middlewares/authorizeRoles");

router
  .route("/")
  .get(getAllMenus)
  .post(protect, authorizeRoles("admin"), createMenu);

// add food item to a specific menu (more specific, must come before /:menuId)
router
  .route("/:menuId/addItem")
  .patch(protect, authorizeRoles("admin"), addItemToMenu);

router.route("/:menuId").delete(protect, authorizeRoles("admin"), deleteMenu);

module.exports = router;
