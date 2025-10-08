import Plans from "@/components/Plans";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

const Renewal = () => {

  const plansUrl = {
    1: "https://pay.hotmart.com/J95900379T?off=wtd5klnk",
    2: "https://pay.hotmart.com/J95900379T?off=vmsh7nou",
    3: "https://pay.hotmart.com/J95900379T?off=zs51vh49",
    4: "https://pay.hotmart.com/J95900379T?off=cyix0z29",
    5: "https://pay.hotmart.com/J95900379T?off=2zd7t0jv",
    6: "https://pay.hotmart.com/J95900379T?off=d6i5wkjx",
    7: "https://pay.hotmart.com/J95900379T?off=ng709o4i",
    8: "https://pay.hotmart.com/J95900379T?off=nfqzpu1l",
    9: "https://pay.hotmart.com/J95900379T?off=m7jpon5j",
  };


  type planIndex = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | null;

  const { t } = useTranslation()

  const { toast } = useToast();

  useEffect(() => {
    toast({ title: t("renewal.expiredAss"), description: t("renewal.RenewalNow"), duration: 2000 });
  }, [])

  useEffect(() => {
    const planValue = Number(localStorage.getItem("plan")) as planIndex;
    localStorage.removeItem("plan");

    if (planValue && plansUrl[planValue]) {
      const params = new URLSearchParams(window.location.search);
      const paramObj: Record<string, string> = {};
      params.forEach((value, key) => {
        if (key !== "plan") {
          paramObj[key] = value;
        }
      });


      const redirectUrl = new URL(plansUrl[planValue]);
      Object.keys(paramObj).forEach((key) => {
        redirectUrl.searchParams.set(key, paramObj[key]);
      });


      window.location.href = redirectUrl.toString();
    }
  }, []);
  return (
    <>
      <SidebarProvider className="overflow-y-auto">
        <AppSidebar />
        <SidebarInset className="overflow-y-auto">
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
          <div className="w-full flex p-10 flex-col gap-2 relative">
            <Toaster />
            <div className="flex flex-col gap-3 w-full">
              <h2 className="font-bold text-3xl">{t("renewal.renewalPlan")}</h2>
              <p className="text-sm mb-6">{t("renewal.RenewalNow")}</p>
            </div>
            <Plans />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
};

export default Renewal;
