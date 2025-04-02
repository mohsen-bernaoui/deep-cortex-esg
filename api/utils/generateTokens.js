const jwt = require("jsonwebtoken");

const GenerateRegisterTokens = (userId, active, role, isAffiliated) => {
  const AccessToken = jwt.sign(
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
  const RefreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
  return { AccessToken, RefreshToken };
};
const GenerateLoginTokens = (userId, active, role, company) => {
  if (!active || !userId || !role) {
    return { accessToken: null, refreshToken: null };
  }

  const accessTokenPayload = {
    user: userId,
    active: active,
    role: role,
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
  if (!Active || !userId || !Role) {
    return { accessToken: null };
  }

  const AccessTokenPayload = {
    user: userId,
    active: Active,
    role: Role,
  };

  if (Company) {
    AccessTokenPayload.Company = Company;
  }

  const AccessToken = jwt.sign(
    AccessTokenPayload,
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    }
  );

  return AccessToken;
};
const GenerateCreateCompanyTokens = (userId, active, role, company) => {
  if (!active || !userId || !role || !company) {
    return { AccessToken: null };
  }

  const accessTokenPayload = {
    user: userId,
    active: active,
    role: role,
    company: company,
  };

  const AccessToken = jwt.sign(
    accessTokenPayload,
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "15m",
    }
  );

  return { AccessToken };
};
module.exports = {
  GenerateRegisterTokens,
  GenerateLoginTokens,
  GenerateGetRoleToken,
  GenerateCreateCompanyTokens,
};
