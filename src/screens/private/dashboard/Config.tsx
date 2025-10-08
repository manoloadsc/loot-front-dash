import ModalConfirmDesconect from "@/components/modalConfirmDesconect/ModalConfirmDesconect";
import ModalUpdateSeller from "@/components/modalUpdateSeller/ModalUpdateSeller";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { useDashboardFinancial } from "@/contexts/DashboardContext";
import { toast } from "@/hooks/use-toast";
import useDashboardHook from "@/hooks/useDashboardHook";
import { LogOut, MoreVertical, SquarePen } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SkeletonConfig from "@/components/skeletonDashboard/skeletonConfig";
import { formatDateTime } from "@/utils/formatDate";
import useAmazonAds from "@/hooks/useAmazonAds";

export default function Config() {
    const { sellerDataUser, sellerId, token } = useDashboardFinancial()
    const { deleteSeller } = useDashboardHook()
    const { connectAds } = useAmazonAds()
    const [openModalUpdateSeller, setOpenModalUpdateSeller] = useState(false)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate();

    const desconnect = async () => {
        const res = await deleteSeller(sellerId, token)
        if (res?.status === 200) {
            toast({
                title: "Conta desconectada",
                description: "Você foi desconectado com sucesso!",
                duration: 3000,
            });
            navigate("/dashboard-connect")
        }
    }

    const connectAmazonAds = async () => {
        const res = await connectAds(token)
        console.log(res)
        if (res?.status === 200) {
            window.location.href = res.data.url;
        }
    }

    const [loading, setLoading] = useState(true);
    
    setTimeout(() => setLoading(false), 800);

    return loading ? (
        <SkeletonConfig />
    ) : (
        <div className="flex flex-col px-8 py-3 space-y-4">
            <ModalConfirmDesconect
                open={open}
                setOpen={setOpen}
                onAction={desconnect}
            />

            <ModalUpdateSeller
                open={openModalUpdateSeller}
                setOpen={setOpenModalUpdateSeller}
            />

            <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-bold">Configurações</h1>
                <p className="text-sm text-foreground/70">
                    Ajuste as configurações da plataforma como você quiser!
                </p>
            </div>

            <Separator />

            <div className="flex flex-col gap-2">
                <h1 className="text-xl font-bold">Conta da Amazon</h1>
                <p className="text-sm text-foreground/70">
                    Gerencie a sua conta da Amazon
                </p>
            </div>

            <div className="flex">
                <Card className="rounded-2xl bg-black dark:bg-white w-[350px]">
                    <CardHeader className="py-2">
                        <div className="flex w-full justify-between items-center">
                            <div className="flex items-center gap-2">
                                <CardTitle className="text-lg text-white dark:text-black">{sellerDataUser?.name}</CardTitle>
                                <img src="/images/logo-config.svg" className="h-4 w-4" />
                            </div>
                            <div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <MoreVertical className="text-white dark:text-black h-5 w-5 cursor-pointer" />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-56 bg-black dark:bg-white hover:bg-white text-white dark:text-black border-none" align="start">
                                        <DropdownMenuGroup>
                                            <DropdownMenuItem className="hover:bg-white flex gap-2" onClick={() => setOpenModalUpdateSeller(true)}>
                                                <SquarePen className="h-4 w-4" /> Editar loja
                                            </DropdownMenuItem>
                                            <DropdownMenuItem className="hover:bg-white flex gap-2" onClick={() => setOpen(true)}>
                                                <LogOut className="h-4 w-4" /> Desconectar
                                            </DropdownMenuItem>
                                        </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2 py-2">
                        <div>
                            <p className="text-sm text-white dark:text-black">CNPJ: {sellerDataUser?.document}</p>
                            <p className="text-sm text-white dark:text-black">Imposto: {sellerDataUser?.buyerFee}%  </p>
                        </div>

                        <div className="flex items-end justify-between">
                            <Button onClick={() => connectAmazonAds()} className="bg-white dark:bg-black text-black dark:text-white">Vincular Ads</Button>
                            {/* <Button disabled={true} className="bg-white dark:bg-black text-black dark:text-white">Vincular Ads</Button> */}
                            <p className="text-sm text-white dark:text-black">Data da conexão: {sellerDataUser ? formatDateTime(sellerDataUser?.createdAt).split(" ")[0]: "00/00/0000"}</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}