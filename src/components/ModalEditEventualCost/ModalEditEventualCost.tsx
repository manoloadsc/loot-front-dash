import { formatCurrencyBRLMask } from "@/utils/dashboardUtils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { useEffect, useState } from "react";
import useDashboardHook, { OrderSallesQueryParams } from "@/hooks/useDashboardHook";
import { useDashboardProduct } from "@/contexts/DashboardContextProducts";
import { Button } from "../ui/button";
import { toast } from "@/hooks/use-toast";

interface ModalEventualCostProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    orderId: string;
    setSelectedOrderId: (orderId: string) => void;
}

export default function ModalEditEventualCost({ open, setOpen, orderId }: ModalEventualCostProps) {
    const [cost, setCost] = useState("");
    const { token, getSales, sellerId } = useDashboardProduct();
    const { addEventualCost, getSalesHistory } = useDashboardHook();

    const getOneOrder = async () => {
        const filters: OrderSallesQueryParams = {
            sellerId,
            search: orderId
        }
        try {
            const response = await getSalesHistory(token, filters);
            const order = response.orders?.[0];
            console.log(order)
            if (order) {
                console.log(order.eventualCost)
                setCost(String(order.eventualCost * 100));
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleAddEventualCost = async () => {
        try {
            const eventualCost = Number(cost) / 100
            const response = await addEventualCost(orderId, token, eventualCost)
            if (response.status === 204) {
                getSales()
                setOpen(false)
                toast({
                    title: "Lote criado com sucesso!",
                    description: "O lote foi criado e vinculado ao produto.",
                })
                setCost("")
            }
        } catch (error) {
            console.log(error)
        }

    }

    useEffect(() => {
        if (open && orderId) {
            getOneOrder();
        }
    }, [open, orderId]);

    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogContent className="
                    w-full max-w-3xl border border-foreground/30">
                <DialogTitle className="text-xl font-bold">
                   Editar Custo Eventual
                </DialogTitle>
                <DialogDescription className="text-sm -mt-4">
                    Editar um custo eventual
                </DialogDescription>

                <div className="flex-1">
                    <p>Valor do custo eventual: </p>
                    <Input
                        className="border rounded-xl border-foreground/30 bg-card"
                        placeholder="Custo do Produto"
                        name="cost"
                        value={formatCurrencyBRLMask(cost)}
                        onChange={(e) => {
                            const onlyNumbers = e.target.value.replace(/\D/g, "");
                            setCost(onlyNumbers);
                        }}
                    />
                </div>

                <div className="flex justify-end">
                    <Button onClick={handleAddEventualCost} className="bg-green-500 text-white hover:bg-green-600">
                        Editar Custo
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}