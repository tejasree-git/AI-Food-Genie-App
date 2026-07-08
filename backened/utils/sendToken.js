const sendToken = (user, statusCode, res) => {
  const token = user.getJWTToken();

  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.JWT_EXPIRES_TIME * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: false, // IMPORTANT for localhost
    sameSite: "lax", // IMPORTANT for React frontend
    path: "/",
  };

  res.cookie("jwt", token, cookieOptions);

  user.password = undefined;

  res.status(statusCode).json({
    success: true,
    user,   // 🔥 FIX HERE (important consistency)
    token,
  });
};

module.exports = sendToken;