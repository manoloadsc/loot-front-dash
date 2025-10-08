import { Globe, Trash, Settings, ArrowDownUp, Calendar } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import useSupplierHook from "@/hooks/useSupplierHook";
import { useState } from "react";
import { BrandsCell } from "./brandCell";
import { Button } from "./ui/button";
import { formatarDataBR } from "@/utils/formatDate";
import { ProductCountCell } from "./productCell";
import ModalDetailsSupplier from "./modalDetaillsSupplier";
import { Supplier } from "@/screens/private/supplier/Supplier";

interface TableSupplierProps {
  suppliers: Supplier[];
  token: string;
  deleteOneSupplies: (id: string) => Promise<void>;
  onFetchSupplier: () => void;
}

export interface Marca {
  id: string;
  name: string;
}

export interface MarcasPorFornecedor {
  supplierId: string;
  marcas: Marca[];
}

export function TableSupplier({
  suppliers,
  token,
  deleteOneSupplies,
  onFetchSupplier,
}: TableSupplierProps) {
  const [productCountBySupplier, setProductCountBySupplier] = useState<
    Record<string, number>
  >({});
  const [selectedSupplierId, setSelectedSupplierId] = useState<string | null>(
    null
  );
  const { getBrandFromIdSupplier, getProductCountFromIdSupplier } =
    useSupplierHook();
  const [brandsBySupplier, setBrandsBySupplier] = useState<
    Record<string, Marca[]>
  >({});

  const fetchProductCountFromSupplier = async (id: string) => {
    try {
      const response = await getProductCountFromIdSupplier(token, id);

      const count = response?.data?.totalProdutos ?? 0;

      setProductCountBySupplier((prev) => ({
        ...prev,
        [id]: count,
      }));
    } catch (error) {
      console.error("Erro ao buscar contagem de produtos:", error);
    }
  };

  const fetchBrandsFromSupplier = async (id: string) => {
    try {
      const response = await getBrandFromIdSupplier(token, id);
      const marcas = response?.data.marcas || [];
      setBrandsBySupplier((prev) => ({
        ...prev,
        [id]: marcas,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="border dark:border-none border-border bg-card rounded-2xl min-h-[calc(100vh-200px)] max-h-[calc(100vh-200px)] overflow-y-auto">
      <Table className="bg-card rounded-tl-2xl rounded-tr-2xl ">
        <TableHeader>
          <TableRow className="border-b border-border">
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Nome <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Produtos <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Marcas <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Contato <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Categoria <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground">
              <div className="flex justify-center items-center gap-2"></div>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {suppliers.map((sup) => (
            <TableRow key={sup.id} className="bg-background">
              <TableCell className="font-semibold text-lg text-center">
                <div className="flex flex-col gap-1 ">
                  {sup.name}

                  <div className="text-xs text-center flex justify-center items-center gap-2">
                    <Calendar className="text-foreground/60 h-4 w-4" />
                    <p className="text-foreground/60">
                      {formatarDataBR(sup.created_at)}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <ProductCountCell
                  supplierId={sup.id}
                  productCountBySupplier={productCountBySupplier}
                  fetchProductCountFromSupplier={fetchProductCountFromSupplier}
                />
              </TableCell>
              <BrandsCell
                supplierId={sup.id}
                brandsBySupplier={brandsBySupplier}
                fetchBrandsFromSupplier={fetchBrandsFromSupplier}
              />
              <TableCell className="flex items-center justify-center flex-col gap-2">
                <Button className="bg-emerald-400 rounded-lg text-black flex gap-1 items-center h-7 justify-center" onClick={() => {
                  window.open(`https://api.whatsapp.com/send/?phone=${sup.number}`, "_blank")
                }}>
                  <FaWhatsapp className="text-md" /> Whatsapp
                </Button>
                <Button
                  className="bg-foreground rounded-lg text-background flex gap-1 items-center h-7 justify-center"
                  onClick={() => {
                    window.open(sup.site, '_blank');
                  }}
                >
                  <Globe className="h-4 w-6" /> Site
                </Button>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex justify-center">
                  <div className="p-2 h-6 border border-border rounded-lg bg-background text-foreground flex items-center justify-center font-medium capitalize">
                    {sup.category}
                  </div>
                </div>
              </TableCell>
              <TableCell className="flex gap-2 justify-center items-center">
                <Button
                  className="rounded-xl border h-10 w-10 p-0 border-border hover:opacity-80"
                  onClick={() => setSelectedSupplierId(sup.id)}
                >
                  <Settings className="h-4 w-4" />
                </Button>
                <Button
                  className="rounded-xl border h-10 w-10 p-0 border-red-500 hover:opacity-80 hover:bg-opacity-80"
                  onClick={() => deleteOneSupplies(sup.id)}
                >
                  <Trash className="h-4 w-4 text-red-500" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {selectedSupplierId && (
        <ModalDetailsSupplier
          id={selectedSupplierId}
          token={token}
          openModal={true}
          setOpenModal={() => setSelectedSupplierId(null)}
          onFetchSupplier={onFetchSupplier}
        />
      )}
    </div>
  );
}
