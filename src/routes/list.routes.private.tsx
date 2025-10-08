import Settings from "@/screens/private/config-profile/Settings";
import Home from "@/screens/private/home/Home";
import MyProfile from "@/screens/private/my-profile/MyProfile";
import Pricing from "@/screens/private/pricing/Pricing";
import Help from "@/screens/private/help/Help";
import { Navigate, Outlet } from "react-router-dom";
import UpdatePlans from "@/screens/private/update-plan/updatePlans";
import Renewal from "@/screens/private/renewal/Renewal";
import Dashboard from "@/screens/private/dashboard/Dashboard";
import AmazonAds from "@/screens/private/dashboard/AmazonAds";
import DashboardConnectAmazon from "@/screens/private/dashboard/DashboardConnectAmazon";
import ProductsDashboard from "@/screens/private/dashboard/ProductsDashboard";
import MySalles from "@/screens/private/dashboard/MySales";
import ExpenseControlDashboard from "@/screens/private/dashboard/ExpensesControl";
import { DashboardFinancialProvider } from "@/contexts/DashboardContext";
import { DashboardProductProvider } from "@/contexts/DashboardContextProducts";
import SalesWithoutBatch from "@/screens/private/dashboard/SalesWithoutBatch";
import Config from "@/screens/private/dashboard/Config";

export default function PrivateRoute() {
  return {
    children: [
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "*",
        element: <Navigate to="/home" />,
      },
      {
        path: "/dashboard-connect",
        element: <DashboardConnectAmazon />,
      },
      {
        path: "/dashboard/",
        element: (
          <DashboardFinancialProvider>
            <Outlet />
          </DashboardFinancialProvider>
        ),
        children: [
          { path: "management", element: <Dashboard /> },
          { path: "expenses-control", element: <ExpenseControlDashboard /> },
          { path: "settings", element: <Config/> },
          { path: "ads", element: <AmazonAds /> }
        ]
      },
      {
        path: "/dashboard/",
        element: (
          <DashboardProductProvider>
            <Outlet />
          </DashboardProductProvider>
        ),
        children: [
          { path: "products", element: <ProductsDashboard /> },
          { path: "sales", element: <MySalles /> },
          { path: "sales-without-batch", element: <SalesWithoutBatch />}
        ]
      },
      {
        path: "/pricing",
        element: <Pricing />,
      },
      {
        path: "/settings",
        element: <Settings />,
      },
      {
        path: "/plans-profile",
        element: <UpdatePlans />,
      },
      {
        path: "/my-profile",
        element: <MyProfile />,
      },
      {
        path: "/help",
        element: <Help />,
      },
      {
        path: "/renewal",
        element: <Renewal />,
      },
    ]
  };
}
