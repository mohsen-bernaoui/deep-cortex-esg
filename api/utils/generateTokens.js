const jwt = require("jsonwebtoken");

const generateTokens = (userId, active, role, isAffiliated) => {
  const accessToken = jwt.sign(
    {
      user: userId,
      active: active,
      role: role,
      isAffiliated: isAffiliated,
    },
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
const generate_Tokens_Logging = (
  userId,
  active,
  role,
  isAffiliated,
  company
) => {
  if (
    !active ||
    !userId ||
    !role ||
    role === undefined ||
    isAffiliated === undefined
  ) {
    return { accessToken: null, refreshToken: null };
  }

  const accessTokenPayload = {
    user: userId,
    active: active,
    role: role,
    isAffiliated: isAffiliated,
  };

  if (company) {
    accessTokenPayload.company = company;
  }

  const accessToken = jwt.sign(
    accessTokenPayload,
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
