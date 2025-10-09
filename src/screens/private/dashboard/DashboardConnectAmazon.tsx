import { useEffect, useState } from "react";
import { CardNiveis } from "../../../components/CardNiveis";
import useAmazonAuth from "../../../hooks/useAmazonAuth";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import trophy from "../../../assets/trophy.svg";
import { toast } from "@/hooks/use-toast";
import SkeletonConnectAmazon from "@/components/skeletonDashboard/skeletonConnectAmazon";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export default function DashboardConnectAmazon() {
  const { isConnect, connect, verifyConnection } = useAmazonAuth();
  const [isLoadingVerify, setLoadingVerify] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token") || "";

  const connectAmazon = async () => {
    const response = await connect(token);
    if (response.url) {
      const url = new URL(response.url)
      url.searchParams.set("redirect_uri", "https://dash.loot.cx/dashboard-connect")

      window.location.href = url.toString()
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const spapi_oauth_code = searchParams.get("spapi_oauth_code");
    const state = searchParams.get("state");
    const selling_partner_id = searchParams.get("selling_partner_id");

    const handleAmazonConnection = async () => {
      const response = await isConnect(token);

      if (response.sellingPartnerIds.length > 0) {
        localStorage.setItem("sellerId", response.sellingPartnerIds[0]);
        navigate("/dashboard/management");
        return;
      }

      if (spapi_oauth_code && selling_partner_id && state?.includes("verify-loot")) {
        setLoadingVerify(true);
        try {
          const response = await verifyConnection(token, selling_partner_id, spapi_oauth_code);

          if (response?.data.sellingPartnerIds.length > 0) {
            navigate("/dashboard/management");
            setLoadingVerify(false);
          }
        } catch (err) {
          const error = err as AxiosError

          if (error.response?.status === 409) {
            toast({
              description: "Essa conta já está vinculada a um usuário!",
              variant: "destructive",
            });

            setLoadingVerify(false);
          }
        } finally {
          const url = new URL(window.location.href);
          url.searchParams.delete("spapi_oauth_code");
          url.searchParams.delete("selling_partner_id");
          url.searchParams.delete("state");

          window.history.replaceState({}, "", url.pathname);
        }
      }
    };

    handleAmazonConnection();
  }, []);

  const [loading, setLoading] = useState(true);

  setTimeout(() => setLoading(false), 800);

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

          {loading ? (
            <SkeletonConnectAmazon />
          ) : (
            <div className="flex flex-col gap-6 w-full max-w-full p-2 sm:p-4 md:flex-row md:gap-8 md:items-center md:p-8">
              <Dialog open={isLoadingVerify}>
                <DialogContent className="w-full max-w-xs sm:max-w-md md:max-w-2xl min-h-[40%] border border-border">
                  <DialogHeader className="text-center flex flex-col items-center">
                    <DialogTitle>Conectando sua conta</DialogTitle>
                    <DialogDescription>Aguarde enquanto conectamos sua conta Amazon.</DialogDescription>
                  </DialogHeader>
                  <div className="w-full flex justify-center items-center -mt-24">
                    <div className="relative h-16 w-16 flex items-center justify-center text-[#FFB800]">
                      <div className="absolute inset-0 rounded-full border-2 border-t-[#FFB800] border-l-transparent border-b-transparent border-r-transparent animate-spin"></div>
                    </div>

                  </div>
                </DialogContent>
              </Dialog>

              {/* Coluna da esquerda: Níveis e Premiação */}
              <div className="bg-card rounded-3xl border border-[#FFB800] w-full max-w-full sm:max-w-md flex flex-col items-center p-4 sm:p-6 md:p-8">
                <div className="flex flex-col items-center mb-6">
                  <div className="p-3 mb-4">
                    <img
                      src={trophy}
                      alt="Troféu"
                      width={80}
                      height={80}
                      className=""
                    />
                  </div>
                  <h1 className="text-2xl font-bold text-center">
                    Níveis e Premiação
                  </h1>
                  <p className="text-center text-sm text-foreground/80 mb-2">
                    Com base no seu faturamento você pode subir de níveis e ganhar
                    prêmios pelo seu resultado!
                  </p>
                </div>
                {/* Lista de níveis */}
                <div className="flex flex-col gap-4 w-full">
                  <CardNiveis
                    titulo="Desbravador"
                    descricao="Nível desbravador são para os iniciantes que tem o faturamento entre R$0 à R$500K."
                    level="1"
                    progresso={15}
                  />
                  <CardNiveis
                    titulo="Aventureiro"
                    descricao="Nível aventureiro para quem já tem experiência e fatura entre R$500K à R$1M."
                    level="2"
                    progresso={40}
                  />
                  <CardNiveis
                    titulo="Expert"
                    descricao="Nível expert para quem já é profissional e fatura entre R$1M à R$10M."
                    level="3"
                    progresso={69}
                  />
                </div>
              </div>
              {/* Coluna da direita: Conectar Amazon */}
              <div className="flex flex-col items-center justify-center bg-background rounded-xl w-full max-w-full sm:max-w-xl p-4 sm:p-6 md:p-10 md:ml-32 mt-6 md:mt-0">
                <div className="flex flex-col items-center mb-8">
                  <div className="bg-white rounded-full p-6 mb-4">
                    <img
                      src="/images/amazon-brand.png"
                      alt="Amazon"
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                  <h2 className="text-4xl font-bold text-center mb-2">
                    Conecte sua conta <p>da Amazon</p>
                  </h2>
                  <p className="text-center text-foreground/80 mb-6 max-w-md">
                    Conecte sua conta Amazon para acessar e analisar suas informações em
                    nosso dashboard personalizado.
                  </p>
                </div>
                <div className="flex flex-row items-center justify-center">
                  <button
                    onClick={connectAmazon}
                    className="bg-foreground text-background font-semibold rounded-xl px-6 py-2 transition-all w-full max-w-xs flex flex-row items-center justify-center gap-2"
                  >
                    Conectar minha conta
                    <img
                      src="/images/simbolamz.png"
                      alt="Arrow"
                      className="w-6 h-6 object-contain"
                    />
                  </button>
                </div>
              </div>
            </div>
          )}
          </SidebarInset>
          </SidebarProvider>
        </>
        )
}
