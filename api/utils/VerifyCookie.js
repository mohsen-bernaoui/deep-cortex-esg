const User = require("../models/User/User");
const jwt = require("jsonwebtoken");

const VerifyCookie = async (req) => {

  const refreshToken = req.RefreshToken;

  if (!refreshToken) {
    return false;
  }

  try {
    const decoded = await new Promise((resolve, reject) => {
      jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET,
        (err, decoded) => {
          if (err) {
            reject(new Error("Invalid token"));
          } else {
            resolve(decoded);
          }
        }
      );
    });

    const user = await User.findById(decoded.userId);

    return user && user.Active;
  } catch (err) {
    return false;
  }
};

module.exports = VerifyCookie;
