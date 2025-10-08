import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "../ui/dialog";

interface Props {
    open: boolean
    setOpen: (value: boolean) => void
    onAction: () => void
}

export default function ModalConfirmDesconect({ open, setOpen, onAction }: Props) {
    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogContent className="
            w-full max-w-3xl border border-foreground/30">
                <DialogTitle>
                    Deseja Desconectar sua conta?
                </DialogTitle>
                <DialogDescription>
                    Você será desconectado da sua conta Amazon Seller.
                </DialogDescription>

                <DialogFooter>
                    <Button
                        className="bg-red-500"
                        type="button"
                        onClick={
                            () => {
                                setOpen(false)
                            }
                        }>
                        Confirmar
                    </Button>
                    <Button
                        className="bg-green-500"
                        type="button"
                        onClick={
                            () => {
                                setOpen(false)
                                onAction()
                            }
                        }>
                        Confirmar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}