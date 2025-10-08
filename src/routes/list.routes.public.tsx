import ForgotPassword from "@/screens/public/forgot-password/ForgotPassword";
import SignIn from "@/screens/public/login/SignIn";
import SignUp from "@/screens/public/register/SignUp";
import ResetPassword from "@/screens/private/reset-password/ResetPassword";
import { Navigate } from "react-router-dom";
import SignupPasswordGoogle from "@/screens/public/signup-password-google/SignupPasswordGoogle";
import ThankYou from "@/screens/public/thank-you/ThankYou";


const checkAuth = () => {
  const token = localStorage.getItem("token");
  if (token) {
    try {
      const decodedJwt = JSON.parse(atob(token.split(".")[1]));
      if (decodedJwt.exp * 1000 < Date.now()) {
        localStorage.removeItem("token");
        localStorage.removeItem("sellerId");
        return false;
      }
      return true;
    } catch (e) {
      return false;
    }
  }
  return false;
};

export default function PublicRoute() {
  return [
    {
      path: "/login",
      element: checkAuth() ? <Navigate to="/home" replace /> : <SignIn />,
    },
    {
      path: "/register",
      element: checkAuth() ? <Navigate to="/product-manager" replace /> : <SignUp />,
    },
    {
      path: "/forgot-password",
      element: checkAuth() ? <Navigate to="/home" replace /> : <ForgotPassword />,
    },
    {
      path: "/reset-password",
      element: checkAuth() ? <Navigate to="/home" replace /> : <ResetPassword />,
    },
    {
      path: `/signup-password-google/:id`,
      element: checkAuth() ? <Navigate to="/home" replace /> : <SignupPasswordGoogle />,
    },
    {
      path: "*",
      element: <Navigate to="/login" replace />,
    },
    {
      path: "/thank-you",
      element: <ThankYou />,
    }

  ];
}
