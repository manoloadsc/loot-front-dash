import { Button } from "@/components/ui/button";
import { Chrome } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import SkeletonAnalyser from "@/components/AnalyserSkeleton";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export default function Analyser() {
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  setTimeout(() => setLoading(false), 800);

  return loading ? (
    <SkeletonAnalyser />
  ) : (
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
          <div className="w-full h-full flex p-6 md:p-10 flex-col gap-4 md:gap-2">
            <div className="flex flex-col gap-3 w-full">
              <h1 className="font-bold text-2xl md:text-3xl">
                {t("analyser.analyser")}
              </h1>
            </div>
            <div className="w-full min-h-[500px] bg-foreground/5 border border-foreground/10 rounded-2xl flex flex-col justify-center items-center p-4 md:p-10">
              <div className="w-full md:w-2/3 lg:w-1/3 flex flex-col justify-center items-center gap-4 md:gap-2">
                <p className="text-center">
                  <b>{t("analyser.onePass")}</b> {t("analyser.pressButton")}
                </p>
                <Button
                  onClick={() =>
                    window.open(
                      "https://chromewebstore.google.com/detail/loot/hokaloiopcfalkbikiolfdacbbnlkknf",
                      "_blank"
                    )
                  }
                  className="font-semibold gap-2 items-center w-full md:w-3/5 rounded-xl gradient-primary text-black hover:bg-foreground/90"
                >
                  <Chrome className="h-4 w-4" /> {t("analyser.downloadExtensionButton")}
                </Button>

                <Separator className="my-2" />

                <p className="text-center">
                  <b>{t("analyser.twoPass")}</b> {t("analyser.loginExtension")}
                </p>

                <Separator className="my-2" />

                <p className="text-center">
                  <b>{t("analyser.thrirdPass")}</b> {t("analyser.enterAmazonStart")}
                </p>
              </div>
            </div>
          </div>
          </SidebarInset>
          </SidebarProvider>
        </>
        );
}
