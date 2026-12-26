import { jwtDecode } from "jwt-decode";

interface IRoute {
  role?: string;
  user?: string;
  isAffiliated?: boolean;
  company?: string;
}
export const UserRole = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return null;
    }
    const decodedToken: IRoute = jwtDecode(token);

    return decodedToken.role;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
export const UserId = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return null;
    }
    const decodedToken: IRoute = jwtDecode(token);

    return decodedToken.user;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
export const CheckIfAffiliate = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return null;
    }
    const decodedToken: IRoute = jwtDecode(token);

    return decodedToken.isAffiliated;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
export const isTokenValid = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    return decodedToken.exp > currentTime;
  } catch (error) {
    console.error("Error decoding token:", error);
    return false;
  }
};
export const isAuthenticated = () => {
  return isTokenValid();
};
export const CompanyId = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      return null;
    }
    const decodedToken: IRoute = jwtDecode(token);

    return decodedToken.company;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
