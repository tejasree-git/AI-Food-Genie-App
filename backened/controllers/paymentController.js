const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const ErrorHandler = require("../utils/errorHandler");
const dotenv = require("dotenv");

dotenv.config({ path: "./config/config.env" });

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// ======================================
// CREATE STRIPE CHECKOUT SESSION
// POST /api/v1/payment/process
// ======================================
exports.processPayment = catchAsyncErrors(async (req, res, next) => {
  const { items } = req.body;

  if (!items || items.length === 0) {
    return next(new ErrorHandler("Cart is empty", 400));
  }

  console.log("Payment Request:", req.body);

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],

    customer_email: req.user.email,

    phone_number_collection: {
      enabled: true,
    },

    shipping_address_collection: {
      allowed_countries: ["IN", "US"],
    },

    line_items: items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.foodItem.name,
        },
        unit_amount: item.foodItem.price * 100,
      },
      quantity: item.quantity,
    })),

    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: "Delivery Charges",
          fixed_amount: {
            amount: 5500, // ₹55.00
            currency: "inr",
          },
          delivery_estimate: {
            minimum: {
              unit: "hour",
              value: 1,
            },
            maximum: {
              unit: "hour",
              value: 3,
            },
          },
        },
      },
    ],

    mode: "payment",

    success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,

    cancel_url: `${process.env.FRONTEND_URL}/cart`,
  });

  console.log("Stripe Session Created:", session.id);

  res.status(200).json({
    success: true,
    url: session.url,
  });
});

// ======================================
// SEND STRIPE PUBLIC KEY
// GET /api/v1/stripeapi
// ======================================
exports.sendStripeApi = catchAsyncErrors(async (req, res) => {
  res.status(200).json({
    success: true,
    stripeApiKey: process.env.STRIPE_API_KEY,
  });
});