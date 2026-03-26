const jwt = require("jsonwebtoken");
const User = require("../models/User/User");
const auth = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.User = decoded;
    next();
  } catch (e) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

const checkPermissions = (...requiredPermissions) => {
  return (req, res, next) => {
    const { role, permissions } = req.User;

    if (role === "admin") {
      return next();
    }

    if (
      permissions &&
      requiredPermissions.some((permission) => permissions.includes(permission))
    ) {
      return next();
    }

    return res.status(403).json({ message: "Permission denied" });
  };
};

const checkToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      //check if User is active
      if (!decoded.active) {
        return res.status(401).json({ message: "User is not active" });
      }
      req.User = decoded;
      next();
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken || refreshToken === "undefined") {
          return res.status(401).json({ message: "No refresh token provided" });
        }

        try {
          const decodedRefreshToken = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET
          );
          const user = await User.findById(decodedRefreshToken.userId);
          if (!user) {
            return res.status(401).json({ message: "User not found" });
          }
          const tokenPayload = {
            user: user._id,
            active: user.Active,
            role: user.Role,
          };
          if (user.Company && user.Company.length > 0) {
            tokenPayload.company = user.Company;
          }
          const newAccessToken = jwt.sign(
            tokenPayload,
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "15m" }
          );
          res.setHeader("authorization", newAccessToken);
          req.User = tokenPayload;
          next();
        } catch (err) {
          return res.status(401).json({ message: "Invalid refresh token" });
        }
      } else {
        return res.status(401).json({ message: "Invalid access token" });
      }
    }
  } catch (error) {
    console.error("Error checking token:", error);
    res.status(500).json({ message: "Server error" });
  }
};
module.exports = { auth, checkPermissions, checkToken };
