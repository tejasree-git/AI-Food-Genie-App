const express = require("express");
const app = express();

const path = require("path");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const fileUpload = require("express-fileupload");

const ErrorHandler = require("./utils/errorHandler");
const errorMiddleware = require("./middlewares/errors");

// ================= Routes =================
const foodRouter = require("./routes/foodItem");
const restaurantRouter = require("./routes/restaurant");
const menuRouter = require("./routes/menu");
const orderRouter = require("./routes/order");
const authRouter = require("./routes/auth");
const paymentRouter = require("./routes/payment");
const cartRouter = require("./routes/cart");

// ================= Middlewares =================

// CORS Configuration
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(cookieParser());

app.use(
  fileUpload({
    useTempFiles: true,
  })
);

// ================= API ROUTES =================

// Authentication
app.use("/api/v1/users", authRouter);

// Restaurants
app.use("/api/v1/eats/stores", restaurantRouter);
app.use("/api/v1/eats/orders", orderRouter);
// Food Items
app.use("/api/v1/eats", foodRouter);

// Menus
app.use("/api/v1/eats/menus", menuRouter);

// Cart
app.use("/api/v1/eats/cart", cartRouter);

// Orders


// Payments
app.use("/api/v1", paymentRouter);

// ================= View Engine =================

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// ================= 404 =================

app.use((req, res, next) => {
  next(new ErrorHandler(`Route ${req.originalUrl} not found`, 404));
});

// ================= Error Middleware =================

app.use(errorMiddleware);

module.exports = app;