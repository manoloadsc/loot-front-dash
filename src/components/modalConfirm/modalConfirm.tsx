import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "../ui/dialog";

interface Props {
    open: boolean
    setOpen: (value: boolean) => void
    onDelete: (id: string) => void
    setSelectedIdBatch: (value: string) => void
    id: string
}

export default function ModalConfirm({ open, setOpen, id, onDelete, setSelectedIdBatch }: Props) {
    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogContent className="
            w-full max-w-3xl border border-foreground/30">
                <DialogTitle>
                    Deseja deletar o lote?
                </DialogTitle>
                <DialogDescription>
                    Você não poderá desfazer essa ação.
                </DialogDescription>

                <DialogFooter>
                    <Button
                        className="bg-red-500"
                        type="button"
                        onClick={
                            () => {
                                setOpen(false)
                                setSelectedIdBatch("")
                            }
                        }>
                        Cancelar
                    </Button>
                    <Button
                        className="bg-green-500"
                        type="button"
                        onClick={
                            () => {
                                setOpen(false)
                                setSelectedIdBatch("")
                                onDelete(id)
                            }
                        }>
                        Confirmar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}