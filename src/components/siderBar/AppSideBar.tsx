import * as React from "react";
import { Star, Box, Truck, Home, Search } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useUserProfileHook } from "@/hooks/userProfile";

const data = {
  navMain: [
    {
      title: "Home",
      url: "/home",
      icon: Home,
      isActive: true,
    },
    {
      title: "Dashboard",
      url: "#",
      icon: Box,
      items: [
        {
          title: "Gestão da loja",
          url: "/dashboard/management",
        },
        {
          title: "Produtos",
          url: "/dashboard/products",
        },
        {
          title: "Minhas vendas",
          url: "/dashboard/sales",
        },
        {
          title: "Controle de gastos",
          url: "/dashboard/expenses-control",
        },
        {
          title: "Amazon Ads",
          url: "/dashboard/ads",
        },
        {
          title: "Configurações",
          url: "/dashboard/settings",
        },
      ],
    },
  ],
};

export interface User {
  email: string;
  fistName: string;
  lastName: string;
  picture: string;
}
export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [userData, setUserData] = React.useState<User | null>(null);
  const { getUserProfile } = useUserProfileHook();

  const fetchUserProfile = async () => {
    const data = await getUserProfile();
    setUserData(data as unknown as User);
  };

  React.useEffect(() => {
    fetchUserProfile();
  }, []);

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarContent className="bg-card">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter className="bg-card">
        <NavUser datas={userData!} />
      </SidebarFooter>
    </Sidebar>
  );
}
