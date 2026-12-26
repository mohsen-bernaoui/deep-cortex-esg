const jwt = require("jsonwebtoken");

const generateTokens = (userId, active) => {
  if (!active || active === false) {
    return { accessToken: null, refreshToken: null };
  }
  const accessToken = jwt.sign(
    { user: userId, active: active },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    }
  );
  const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
  return { accessToken, refreshToken };
};

module.exports = { generateTokens };
