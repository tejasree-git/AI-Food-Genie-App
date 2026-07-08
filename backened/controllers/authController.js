const User = require("../models/user");
const jwt = require("jsonwebtoken");
const { promisify } = require("util");

const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const cloudinary = require("../config/cloudinary");
const sendToken = require("../utils/sendToken");
const crypto = require("crypto");
const Email = require("../utils/email");

// ========================
// REGISTER USER
// ========================
exports.signup = catchAsyncErrors(async (req, res, next) => {
  try {
    console.log("Signup Request Body:", req.body);

    const { name, email, password, passwordConfirm, phoneNumber, avatar } = req.body;

    let avatarData = undefined;
    if (avatar && avatar !== "") {
      const result = await cloudinary.uploader.upload(avatar, {
        folder: "avatars",
        width: 150,
        crop: "scale",
      });
      avatarData = {
        public_id: result.public_id,
        url: result.secure_url,
      };
    }

    const user = await User.create({
      name,
      email,
      password,
      passwordConfirm,
      phoneNumber,
      avatar: avatarData,
    });

    console.log("User Created:", user);

    sendToken(user, 201, res);
  } catch (err) {
    console.log("========== ERROR ==========");
    console.error(err);
    console.log("===========================");
    next(err);
  }
});
// ========================
// LOGIN USER
// ========================
exports.login = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Please enter email & password", 400));
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return next(new ErrorHandler("Invalid Email or Password", 401));
  }

  const isMatched = await user.correctPassword(password, user.password);

  if (!isMatched) {
    return next(new ErrorHandler("Invalid Email or Password", 401));
  }

  sendToken(user, 200, res);
});

// ========================
// PROTECT ROUTE
// ========================
exports.protect = catchAsyncErrors(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return next(new ErrorHandler("Please login to access this resource", 401));
  }

  const decoded = await promisify(jwt.verify)(
    token,
    process.env.JWT_SECRET
  );

  const currentUser = await User.findById(decoded.id);

  if (!currentUser) {
    return next(new ErrorHandler("User no longer exists", 401));
  }

  if (currentUser.changedPasswordAfter(decoded.iat)) {
    return next(
      new ErrorHandler("Password recently changed. Please login again.", 401)
    );
  }

  req.user = currentUser;
  next();
});

// ========================
// GET PROFILE
// ========================
exports.getUserProfile = catchAsyncErrors(async (req, res) => {
  const user = await User.findById(req.user.id);

  res.status(200).json({
    success: true,
    user,
  });
});

// ========================
// UPDATE PASSWORD
// ========================
exports.updatePassword = catchAsyncErrors(async (req, res, next) => {
  const { oldPassword, newPassword, newPasswordConfirm } = req.body;

  const user = await User.findById(req.user.id).select("+password");

  const isMatched = await user.correctPassword(oldPassword, user.password);

  if (!isMatched) {
    return next(new ErrorHandler("Old password is incorrect", 400));
  }

  user.password = newPassword;
  user.passwordConfirm = newPasswordConfirm;

  await user.save();

  sendToken(user, 200, res);
});

// ========================
// UPDATE PROFILE
// ========================
exports.updateProfile = catchAsyncErrors(async (req, res) => {
  const newUserData = {
    name: req.body.name,
    email: req.body.email,
    phoneNumber: req.body.phoneNumber,
  };

  if (req.body.avatar && req.body.avatar !== "") {
    const user = await User.findById(req.user.id);

    if (user.avatar.public_id !== "default") {
      await cloudinary.uploader.destroy(user.avatar.public_id);
    }

    const result = await cloudinary.uploader.upload(req.body.avatar, {
      folder: "avatars",
      width: 150,
      crop: "scale",
    });

    newUserData.avatar = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    newUserData,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({
    success: true,
    user: updatedUser,
  });
});

// ========================
// LOGOUT
// ========================
exports.logout = catchAsyncErrors(async (req, res) => {
  res.cookie("jwt", "", {
    expires: new Date(Date.now()),
    httpOnly: true,
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

// ========================
// FORGOT PASSWORD
// ========================
exports.forgotPassword = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return next(new ErrorHandler("There is no user with that email address", 404));
  }

  const resetToken = user.getResetPasswordToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.FRONTEND_URL}/users/resetPassword/${resetToken}`;

  try {
    await new Email(user, resetUrl).sendPasswordReset();
    res.status(200).json({
      success: true,
      message: `Email sent to: ${user.email}`,
    });
  } catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new ErrorHandler("There was an error sending the email. Try again later!", 500));
  }
});

// ========================
// RESET PASSWORD
// ========================
exports.resetPassword = catchAsyncErrors(async (req, res, next) => {
  const hashedToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) {
    return next(new ErrorHandler("Token is invalid or has expired", 400));
  }

  user.password = req.body.password;
  user.passwordConfirm = req.body.passwordConfirm;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;

  await user.save();

  sendToken(user, 200, res);
});