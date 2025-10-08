import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PublicRoute from "./list.routes.public.tsx";
import PrivateRoute from "./list.routes.private.tsx";
import { LayoutProvider } from "@/components/layout-provider.tsx";
import MagicLink from "@/components/magiclink.tsx";


export const AppRoutes = () => {

  const parseJwt = (token: string) => {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
      return null;
    }
  };

  const checkAuth = () => {
    const token = localStorage.getItem('token')
    if (token) {
      const decodedJwt = parseJwt(token);
      if (decodedJwt.exp * 1000 < Date.now()) {
        localStorage.removeItem('token');
        return false;
      }
      return true;
    }
    return false;
  }

  const router = createBrowserRouter([
    {
      path: "/auth/magic",
      element: <MagicLink />,
    },
    checkAuth() ? PrivateRoute() : {},
    ...PublicRoute(),
  ]);

  return (
    checkAuth() ? (
      <LayoutProvider>
        <RouterProvider router={router} />
      </LayoutProvider>
    ) : (
      <RouterProvider router={router} />
    )
  );
};