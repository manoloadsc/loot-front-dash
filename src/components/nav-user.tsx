
import {
  ChevronsUpDown,
  LogOut,
  Landmark,
  UserIcon,
} from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { getInitialsFromTwoNames } from "@/utils/formatName";
import { User } from "./siderBar/AppSideBar";

interface Props {
  datas: User
}

export function NavUser({ datas } : Props) {
  const { isMobile } = useSidebar()

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("sellerId");
    window.location.href = "/";
  };
  
  return (
    <SidebarMenu>
      <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground bg-foreground/5 rounded-xl"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={datas?.picture} alt={datas?.fistName} />
                  <AvatarFallback className="rounded-lg gradient-primary text-black font-semibold">{datas ? getInitialsFromTwoNames(datas?.fistName, datas?.lastName).toUpperCase():  ""}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{datas?.fistName + " " + datas?.lastName}</span>
                  <span className="truncate text-xs">{datas?.email}</span>
                </div>
                <ChevronsUpDown className="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
              side={isMobile ? "bottom" : "right"}
              align="end"
              sideOffset={4}
            >
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={datas?.picture} alt={datas?.fistName} />
                    <AvatarFallback className="rounded-lg gradient-primary text-black font-semibold">{datas ? getInitialsFromTwoNames(datas?.fistName, datas?.lastName).toUpperCase():  ""}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{datas?.fistName + " " + datas?.lastName}</span>
                    <span className="truncate text-xs">{datas?.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <a href="/my-profile">
                <DropdownMenuItem className="flex gap-2">
                  <UserIcon className="text-foreground h-5 w-5" />
                  <span>Profile</span>
                </DropdownMenuItem>
              </a>
              <a href="/plans-profile">
              <DropdownMenuItem className="flex gap-2">
                <Landmark className="text-foreground h-5 w-5" />
                Meus Planos
              </DropdownMenuItem>
              </a>
              <DropdownMenuSeparator className="bg-foreground/10" />
              <DropdownMenuItem onClick={handleLogout} className="flex gap-2">
                <LogOut className="text-foreground h-5 w-5" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
