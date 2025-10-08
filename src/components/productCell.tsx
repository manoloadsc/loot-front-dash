import { useEffect } from "react";
import { TableCell } from "./ui/table";

interface ProductCountCellProps {
  supplierId: string;
  productCountBySupplier: Record<string, number>;
  fetchProductCountFromSupplier: (id: string) => void;
}

export function ProductCountCell({
  supplierId,
  productCountBySupplier,
  fetchProductCountFromSupplier,
}: ProductCountCellProps) {
  useEffect(() => {
    if (productCountBySupplier[supplierId] === undefined) {
      fetchProductCountFromSupplier(supplierId);
    }
  }, [supplierId]);

  const count = productCountBySupplier[supplierId];

  return (
    <TableCell className="text-center flex justify-center">
      {count === undefined ? (
        <p className="text-xs text-center text-foreground/50">Carregando...</p>
      ) : (
        <p className="text-sm text-center">{count}</p>
      )}
    </TableCell>
  );
}
