import { useEffect, useState } from "react";
import Plans from "@/components/Plans";
import Pixel from "@/components/pixel-facebook-ads/PixelPricing";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

// URLs dos planos
const plansUrl = {
  1: "https://pay.assiny.com.br/Rf6DDc/node/xEixfc",
  2: "https://pay.assiny.com.br/sPtJlM/node/yrBftw",
  3: "https://pay.assiny.com.br/hjMnrj/node/pLoyQG",
  5: "https://pay.assiny.com.br/vOO-Ha/node/x6I1bF",
};

type planIndex = 1 | 2 | 3 | 5 | null;

export default function Pricing() {
  const [urlParams, setUrlParams] = useState<Record<string, string>>({});

  const getUrlParams = () => {
    const params = new URLSearchParams(window.location.search);
    const paramObj: Record<string, string> = {};
    params.forEach((value, key) => {
      paramObj[key] = value;
    });

    return paramObj;
  };

  useEffect(() => {
    const params = getUrlParams();
    setUrlParams(params); // Atualiza o estado com os parâmetros da URL
  }, []); // A dependência vazia garante que só seja executado uma vez após o carregamento inicial

  useEffect(() => {
    const planValue = Number(localStorage.getItem("plan")) as planIndex;

    if (planValue && plansUrl[planValue]) {
      localStorage.removeItem("plan");
      const redirectUrl = new URL(plansUrl[planValue]);

      const params = getUrlParams();
      Object.keys(params).forEach((key) => {
        redirectUrl.searchParams.set(key, params[key]);
      });

      window.location.href = redirectUrl.toString();
    }
  }, []);

  return (
    <>
      <SidebarProvider className="overflow-y-auto">
        <AppSidebar />
        <SidebarInset className="overflow-y-auto max-h-screen">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-between">
            <SidebarTrigger className="h-4 w-4" />

            <div className="flex items-center gap-4">
              <ModeToggle />

              {/* {notificationDrawer ? (
              <NotificationDrawer
                className="hover:bg-accent"
                hasMore={hasMore}
                isLoading={isLoading}
                lastItemRef={lastItemRef}
                deleteNotification={deleteNotification}
                data={notifications}
              />
            ) : (
              <NotificationProductsDropdown
                className="hover:bg-accent"
                lastItemRef={lastItemRef}
                hasMore={hasMore}
                deleteNotification={deleteNotification}
                isLoading={isLoading}
                data={notifications}
              />
            )} */}
            </div>
          </header>

          <div className="w-full flex flex-col items-center overflow-visible">
            <Pixel pixelId="2028759807578939" />
            <Pixel pixelId="373785108609491" />
            {/* Header Section */}
            {/* <div className="w-full top-0 bg-background z-10">
        <header className="flex items-center justify-between px-4 py-2">
          <Logo className="h-12 md:h-16 object-contain" />
          <Button
            onClick={() => logout()}
            className="flex gap-2 justify-center items-center"
          >
            <IoIosLogOut /> Sair
          </Button>
        </header>
      </div> */}

            {/* Plans Section */}
            <div className="w-full p-2 flex justify-center">
              <Plans
                name={urlParams.name}
                email={urlParams.email}
                phone={urlParams.phone}
              />
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
