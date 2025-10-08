import { useEffect } from "react"
import { TableCell } from "./ui/table"
import { Badge } from "./ui/badge"
import { Marca } from "./tableSupplier"

export function BrandsCell({
  supplierId,
  brandsBySupplier,
  fetchBrandsFromSupplier,
}: {
  supplierId: string
  brandsBySupplier: Record<string, Marca[]>
  fetchBrandsFromSupplier: (id: string) => void
}) {
  useEffect(() => {
    if (!brandsBySupplier[supplierId]) {
      fetchBrandsFromSupplier(supplierId)
    }
  }, [supplierId])

  const brands = brandsBySupplier[supplierId]

  return (
    <TableCell>
      {brands ? (
        brands.length > 0 ? (
          <div className="flex gap-1 flex-wrap justify-center ">
            {brands.map((brand) => (
              <Badge key={brand.id} className="rounded-full bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf]">
                {brand.name}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-xs text-center">Sem marcas</p>
        )
      ) : (
        <p className="text-xs text-center">Carregando...</p>
      )}
    </TableCell>
  )
}
