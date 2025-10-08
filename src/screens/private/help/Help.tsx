import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";
import { Separator } from "@/components/ui/separator";
import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import SkeletonHelp from "@/components/HelpSkeleton";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export default function Help() {
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation();

  setTimeout(() => setLoading(false), 1000);
  return loading ? (
    <SkeletonHelp />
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

          <div className="w-full h-full flex p-4 md:p-10 flex-col gap-6 md:gap-4">
            <div className="flex flex-col gap-3 w-full">
              <h1 className="font-bold text-2xl md:text-3xl">{t("sideBar.help")}</h1>
              <p className="text-sm mb-2">
                {t("help.needHelp")}
              </p>
            </div>
            <div className="w-full min-h-[500px] bg-foreground/5 border border-foreground/10 rounded-2xl flex flex-col md:flex-row justify-center items-center p-4 md:p-10 gap-4">
              <div className="flex flex-col w-full md:w-2/4 h-full justify-center items-center gap-4 md:p-10">
                <h2 className="font-bold text-lg md:text-xl text-center">
                  {t("help.talkingWhats")}
                </h2>
                <p className="text-center px-2 md:px-0">
                  {t("help.pressButton")}
                </p>
                <Button
                  onClick={() =>
                    window.open(
                      "https://api.whatsapp.com/send?phone=5543999033233",
                      "_blank"
                    )
                  }
                  className="font-semibold gap-2 items-center w-full md:w-3/5 gradient-primary text-black hover:bg-foreground/90 rounded-xl"
                >
                  <FaWhatsapp className="h-4 w-4" /> {t("help.talkingNow")}
                </Button>
              </div>
              {/* Separator Vertical for Desktop */}
              <Separator className="hidden md:block h-full w-[1px] bg-foreground/10" />
              {/* Separator Horizontal for Mobile */}
              <Separator className="md:hidden w-full h-[1px] bg-foreground/10" />
              <div className="flex flex-col w-full md:w-2/4 h-full justify-center items-center gap-4 md:p-10">
                <h2 className="font-bold text-lg md:text-xl text-center">
                  {t("help.sendEmail")}
                </h2>
                <p className="text-center px-2 md:px-0">
                  {t("help.pressButtonEmail")}
                </p>
                <Button
                  onClick={() =>
                    window.open("mailto:suporte@loot.cx", "_blank")
                  }
                  className="font-semibold gap-2 items-center w-full md:w-3/5 gradient-primary text-black hover:bg-foreground/90 rounded-xl"
                >
                  <Mail className="h-4 w-4" /> {t("help.sendNow")}
                </Button>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
