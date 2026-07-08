const Order = require("../models/order");
const FoodItem = require("../models/foodItem");
const Cart = require("../models/cartModel");
const { ObjectId } = require("mongodb");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const dotenv = require("dotenv");

dotenv.config({ path: "./config/config.env" });

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);


// ======================================
// CREATE NEW ORDER
// POST /api/v1/eats/orders/new
// ======================================

exports.newOrder = catchAsyncErrors(async (req, res, next) => {
  try {
       console.log("Method:", req.method);
    console.log("Body:", req.body);
    console.log("User:", req.user?._id);

    const { session_id } = req.body;

    console.log("Session ID:", session_id);

    if (!session_id) {
      return res.status(400).json({
        success: false,
        message: "Session ID is missing",
      });
    }


    const session = await stripe.checkout.sessions.retrieve(session_id);


    console.log("Payment Status:", session.payment_status);
    console.log("Customer Details:", session.customer_details);


    // ===============================
    // DEBUG CART
    // ===============================

    console.log("Logged in user:", req.user._id);

    const carts = await Cart.find();
    console.log("All carts:", carts);


    const cart = await Cart.findOne({
      user: req.user._id
    })
      .populate({
        path: "items.foodItem",
        select: "name price images stock",
      })
      .populate({
        path: "restaurant",
        select: "name",
      });


    console.log("Found Cart:", cart);



    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }


    if (cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }



    // ===============================
    // ADDRESS
    // ===============================

    const shipping =
      session.shipping_details ||
      session.collected_information?.shipping_details;


    const address =
      shipping?.address ||
      session.customer_details?.address;



    if (!address) {
      return next(
        new ErrorHandler(
          "Shipping address not found",
          400
        )
      );
    }



    const deliveryInfo = {

      address:
        `${address.line1 || ""} ${address.line2 || ""}`.trim(),

      city: address.city || "",

      phoneNo:
        session.customer_details?.phone || "",

      postalCode:
        address.postal_code || "",

      country:
        address.country || "",
    };




    // ===============================
    // ORDER ITEMS
    // ===============================


    const orderItems = cart.items.map((item)=>({

      name:item.foodItem.name,

      quantity:item.quantity,

      image:
        item.foodItem.images?.[0]?.url || "",

      price:item.foodItem.price,

      fooditem:item.foodItem._id

    }));




    // ===============================
    // CREATE ORDER
    // ===============================


    const order = await Order.create({

      orderItems,

      deliveryInfo,


      paymentInfo:{

        id:session.payment_intent,

        status:session.payment_status,

      },


      itemsPrice:
        session.amount_subtotal / 100,


      deliveryCharge:
        session.shipping_cost
        ? session.shipping_cost.amount_total / 100
        : 0,


      finalTotal:
        session.amount_total / 100,


      user:req.user._id,


      restaurant:
        cart.restaurant?._id,


      paidAt:new Date(),

    });



    // clear cart after order

    await Cart.findOneAndDelete({
      user:req.user._id
    });



    res.status(201).json({

      success:true,

      order

    });



  } catch(err){

    console.log("ORDER ERROR:",err);


    res.status(500).json({

      success:false,

      message:err.message

    });

  }

});





// ======================================
// GET SINGLE ORDER
// GET /api/v1/eats/orders/:id
// ======================================


exports.getSingleOrder = catchAsyncErrors(
async(req,res,next)=>{


const order = await Order.findById(req.params.id)
.populate("user","name email")
.populate("restaurant");



if(!order){

return next(
new ErrorHandler(
"Order not found",
404
)
);

}



res.status(200).json({

success:true,

order

});


});





// ======================================
// GET MY ORDERS
// GET /api/v1/eats/orders/me/myOrders
// ======================================


exports.myOrders = catchAsyncErrors(
async(req,res,next)=>{


const orders = await Order.find({

user:new ObjectId(req.user._id)

})
.populate("restaurant");



res.status(200).json({

success:true,

orders

});


});






// ======================================
// GET ALL ORDERS ADMIN
// ======================================


exports.allOrders = catchAsyncErrors(
async(req,res,next)=>{


const orders = await Order.find();



const totalAmount = orders.reduce(

(sum,order)=>

sum + order.finalTotal,

0

);



res.status(200).json({

success:true,

totalAmount,

orders

});


});