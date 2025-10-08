import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

const Home = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const simulateLoad = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(simulateLoad);
  }, []);

  return (

    <SidebarProvider>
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
        <div className="h-screen flex flex-col p-4">

          <h1 className="font-bold text-xl md:text-2xl mb-0 p-0">
            {t("home.init")}
          </h1>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow">
              <Card className="flex flex-col p-4 gap-2 bg-foreground/5 rounded-2xl border-foreground/30">
                {loading ? (
                  <Skeleton className="h-8 w-64 bg-foreground/30 rounded-full" />
                ) : (
                  <p className="font-bold text-xl md:text-2xl">
                    {t("home.welcomeMzAccelerator")}
                  </p>
                )}
                <div className="w-full max-w-full rounded-xl">
                  {loading ? (
                    <Skeleton className="h-[320px] w-full bg-foreground/30 rounded-lg" />
                  ) : (
                    <iframe
                      width="100%"
                      height="320px"
                      className="rounded-lg"
                      src="https://www.youtube.com/embed/CQK2Gz2Xw_4"
                      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  )}
                </div>
                {loading ? (
                  <Skeleton className="h-4 w-full bg-foreground/30 rounded-full" />
                ) : (
                  <p className="opacity-60 text-sm md:text-base">
                    {t("home.phraseWelcome")}
                  </p>
                )}
                {loading ? (
                  <Skeleton className="h-6 w-48 bg-foreground/30 rounded-full mt-2" />
                ) : (
                  <p className="font-bold text-xl md:text-2xl">
                    {t("home.needSuport")}
                  </p>
                )}
                <div className="flex items-center gap-4 leading-tight">
                  {loading ? (
                    <Skeleton className=" bg-foreground/30 mt-4 sm:w-12 sm:h-12 w-8 h-8 rounded-xl" />
                  ) : (
                    <div className="gradient-primary sm:w-12 sm:h-12 w-8 h-8 rounded-xl flex justify-center items-center text-2xl">
                      <FaWhatsapp className="text-black" />
                    </div>
                  )}
                  <div className="flex flex-col justify-center">
                    {loading ? (
                      <Skeleton className="h-6 w-32 bg-foreground/30 rounded-full mb-2" />
                    ) : (
                      <p className="font-bold text-lg md:text-2xl mb-2">Whatsapp</p>
                    )}
                    {loading ? (
                      <Skeleton className="h-4 w-24 bg-foreground/30 rounded-full" />
                    ) : (
                      <p className="opacity-60 text-sm md:text-base">
                        43 999033233
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-4 leading-tight">
                  {loading ? (
                    <Skeleton className="bg-foreground/30 mt-8 sm:w-12 sm:h-12 w-8 h-8 rounded-xl" />
                  ) : (
                    <div className="gradient-primary sm:w-12 sm:h-12 w-8 h-8 rounded-xl flex justify-center items-center text-2xl">
                      <MdOutlineEmail className="text-black" />
                    </div>
                  )}
                  <div className="flex flex-col justify-center">
                    {loading ? (
                      <Skeleton className="h-6 w-24 bg-foreground/30 mb-2" />
                    ) : (
                      <p className="font-bold text-foreground text-lg md:text-2xl">E-mail</p>
                    )}
                    {loading ? (
                      <Skeleton className="h-4 w-36 bg-foreground/30" />
                    ) : (
                      <p className=" opacity-60 text-foreground text-sm md:text-base truncate">
                        suporte@loot.cx
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            </div>

            <div className="flex-grow flex flex-col gap-4">
              <Card className="flex bg-foreground/5 flex-col p-4 gap-2 h-fit-content border-foreground/30 rounded-2xl">
                {loading ? (
                  <Skeleton className="h-6 w-40 bg-foreground/30 rounded-full" />
                ) : (
                  <p className="font-bold text-foreground text-lg md:text-2xl">
                    {t("home.nextPass")}
                  </p>
                )}
                {loading ? (
                  <Skeleton className="h-4 w-32 bg-foreground/30 rounded-full" />
                ) : (
                  <p className="opacity-60 text-sm md:text-base">
                    {t("home.pressButton")}
                  </p>
                )}
                <div>
                  {loading ? (
                    <Skeleton className="h-10 w-32 bg-foreground/30 rounded-xl" />
                  ) : (
                    <Button
                      className="gradient-primary text-black rounded-xl w-[30%]"
                      size="sm"
                      onClick={() =>
                        window.open(
                          "https://link.roiventures.com.br/forms-conheca-a-consultoria-roi",
                          "_blank",
                          "noopener,noreferrer"
                        )
                      }
                    >
                      {t("home.buildAplication")}
                    </Button>
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Home;
