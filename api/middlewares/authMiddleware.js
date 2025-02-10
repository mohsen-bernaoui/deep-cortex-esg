const jwt = require("jsonwebtoken");
const User = require("../models/User");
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

const checkToken = (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
      //check if User is active
      if (!decoded.active === false) {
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
          const newAccessToken = jwt.sign(
            {
              user: decodedRefreshToken.userId,
              active: decodedRefreshToken.active,
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "15m" }
          );
          req.setHeader("authorization", newAccessToken);
          res.setHeader("authorization", newAccessToken);
          req.User = decodedRefreshToken;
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
