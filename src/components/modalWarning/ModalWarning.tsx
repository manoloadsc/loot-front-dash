import { Dialog, DialogDescription, DialogTitle, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";

interface Props {
    setOpen: (value: boolean) => void
    open: boolean
    updateCost: () => void
}

export default function ModalWarning({ open, setOpen, updateCost }: Props) {
    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogContent className="w-full max-w-3xl border-gray-500">
                <DialogTitle>
                    Você preencheu todos os custos dos produtos?
                </DialogTitle>
                <DialogDescription>
                    Essa ação é irreversível. Todos os produtos terão seus custos atualizados com os valores informados. Caso algum valor não tenha sido preenchido, o custo será registrado como R$ 0,00.
                </DialogDescription>

                <div className="flex gap-2 justify-end">
                    <Button className="bg-red-500 hover:bg-red-600 text-white" onClick={() => setOpen(false)}>
                        Cancelar
                    </Button>
                    <Button onClick={updateCost} className="bg-green-500 hover:bg-green-600 text-white">Continuar</Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}