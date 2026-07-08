const express = require("express");
const router = express.Router();

const {
  newOrder,
  getSingleOrder,
  myOrders,
} = require("../controllers/orderController");

const authController = require("../controllers/authController");
console.log("ORDER ROUTER LOADED");

router.get("/test", (req,res)=>{
    res.json({
        success:true,
        message:"Order route working"
    });
});
// CREATE ORDER
router.post(
  "/new",
  authController.protect,
  newOrder
);
// MY ORDERS
router.get("/me/myOrders", authController.protect, myOrders);

// SINGLE ORDER
router.get("/:id", authController.protect, getSingleOrder);

module.exports = router;