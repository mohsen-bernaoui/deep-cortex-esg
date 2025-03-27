const jwt = require("jsonwebtoken");

const GenerateRegisterTokens = (userId, active, role, isAffiliated) => {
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
const GenerateLoginTokens = (userId, active, role, isAffiliated, company) => {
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
const GenerateGetRoleToken = (userId, Active, Role, Company) => {
  if (!Active || !userId || !Role || Company === undefined) {
    return { accessToken: null, refreshToken: null };
  }

  const accessTokenPayload = {
    user: userId,
    active: Active,
    role: Role,
  };

  if (Company) {
    accessTokenPayload.Company = Company;
  }

  const accessToken = jwt.sign(
    accessTokenPayload,
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    }
  );

  return accessToken;
};
const GenerateCreateCompanyTokens = (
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
    company: company,
  };

  const accessToken = jwt.sign(
    accessTokenPayload,
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    }
  );

  return { accessToken };
};
module.exports = {
  GenerateRegisterTokens,
  GenerateLoginTokens,
  GenerateGetRoleToken,
  GenerateCreateCompanyTokens,
};
