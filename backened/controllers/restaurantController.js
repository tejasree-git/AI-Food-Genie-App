const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const APIFeatures = require("../utils/apiFeatures");
const Restaurant = require("../models/restaurant");

// ======================================================
// Get All Restaurants
// ======================================================
exports.getAllRestaurants = catchAsyncErrors(async (req, res, next) => {
  const apiFeatures = new APIFeatures(
    Restaurant.find(),
    req.query
  )
    .search()
    .sort();

  const restaurants = await apiFeatures.query;

  res.status(200).json({
    status: "success",
    count: restaurants.length,
    restaurants,
  });
});

// ======================================================
// Get Single Restaurant
// ======================================================
exports.getRestaurant = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.storeId);

  if (!restaurant) {
    return next(
      new ErrorHandler("Restaurant not found", 404)
    );
  }

  res.status(200).json({
    status: "success",
    restaurant,
  });
});

// ======================================================
// Create Restaurant
// ======================================================
exports.createRestaurant = catchAsyncErrors(async (req, res, next) => {
  try {
    console.log("========== BODY ==========");
    console.log(req.body);

    const restaurant = await Restaurant.create(req.body);

    res.status(201).json({
      success: true,
      restaurant,
    });
  } catch (err) {
    console.error("========== ERROR ==========");
    console.error(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});
// ======================================================
// Delete Restaurant
// ======================================================
exports.deleteRestaurant = catchAsyncErrors(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.storeId);

  if (!restaurant) {
    return next(
      new ErrorHandler("Restaurant not found", 404)
    );
  }

  await restaurant.deleteOne();

  res.status(200).json({
    status: "success",
    message: "Restaurant deleted successfully",
  });
});