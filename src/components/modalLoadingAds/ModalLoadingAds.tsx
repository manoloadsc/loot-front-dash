import LogoAmazon from "../logoAmazon/LogoAmazon";
import { Dialog, DialogContent } from "../ui/dialog";
import { Progress } from "../ui/progress";

interface ModalLoadingAdsPros {
    open: boolean
    setOpen: (open: boolean) => void
    progress: number
}

export default function ModalLoadingAds({ progress, open, setOpen }: ModalLoadingAdsPros) {
    return (
        <Dialog open={open} onOpenChange={(value) => {
            if (value === false) {
                setOpen(false);
            }
        }}>
            <DialogContent className="w-full max-w-3xl border-gray-500">
                <div className="flex flex-col gap-2 p-8 justify-center items-center ">
                    <LogoAmazon />

                    <h1 className="font-bold text-2xl">Conectando sua conta</h1>

                    <Progress value={progress} />

                    <p className="text-center">Aguarde o carregamento finalizar para poder ter acesso a seu histórico de campanhas!</p>
                </div>
            </DialogContent>
        </Dialog>
    )
}