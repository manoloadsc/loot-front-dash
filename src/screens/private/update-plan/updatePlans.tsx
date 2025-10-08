import { UserProfileChangePasswordResponseDto } from "@/client/api-back";
import PlansUpdate from "@/components/plansUpdate";
import { useUserProfileHook } from "@/hooks/userProfile";
import useUserHook from "@/hooks/useUserHook";
import { Separator } from "@radix-ui/react-select";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Skeleton } from "@/components/ui/skeleton";
import SkeletonPlanCard from "@/components/plansSkeleton";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

const UpdatePlans = () => {
  const [userData, setUserData] =
    useState<UserProfileChangePasswordResponseDto | null>(null);
  const [plan, setPlan] = useState<any | null>(null);
  const { getUserProfile } = useUserProfileHook();
  const { userControllerGetUserPlan } = useUserHook();
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(true); // Estado para controlar o loading

  const verifyPlan = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const response = await userControllerGetUserPlan(token);
        setPlan(response?.data || null);
      }
    } catch (error) {
      console.error("Error fetching user plan:", error);
      setPlan(null);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const data = await getUserProfile();
      setUserData(data || null);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      setUserData(null);
    }
  };

  useEffect(() => {
    fetchUserProfile();
    verifyPlan();
  }, []);

  useEffect(() => {
    if (userData && plan) {
      setIsLoading(false);
    }
  }, [userData, plan]);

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

          <div className="w-full flex flex-col gap-4 rounded-lg p-6 mt-2 justify-center">
            <div className="flex flex-col gap-2 w-full">
              {/* Skeleton para o título e descrição */}
              {isLoading ? (
                <>
                  <Skeleton className="h-8 w-1/3 bg-foreground/30 rounded-full" />{" "}
                  {/* Skeleton para título */}
                  <Skeleton className="h-6 w-2/3 bg-foreground/30 rounded-full" />{" "}
                  {/* Skeleton para descrição */}
                </>
              ) : (
                <>
                  <h2 className="font-bold text-3xl text-foreground">
                    {t("plansProfile.availablePlans")}
                  </h2>
                  <p className="text-foreground text-sm">
                    {t("plansProfile.plansWeOffer")}
                  </p>
                </>
              )}
              <Separator className="border-gray-300 dark:border-neutral-700" />
            </div>

            {isLoading ? (
              // Skeleton para o componente PlansUpdate
              <SkeletonPlanCard />
            ) : (
              <PlansUpdate
                email={userData?.email || ""}
                firstName={userData?.fistName || ""}
                lastName={userData?.lastName || ""}
                id={plan.planId}
              />
            )}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
};

export default UpdatePlans;
