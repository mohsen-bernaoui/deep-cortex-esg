const jwt = require("jsonwebtoken");

const generateTokens = (userId, active) => {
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
const generate_Tokens_Logging = (userId, active) => {
  if (
    active === false ||
    !active ||
    !userId ||
    active === undefined ||
    userId === undefined
  ) {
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
module.exports = { generateTokens, generate_Tokens_Logging };
