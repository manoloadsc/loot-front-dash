import { Trash, ArrowDownUp } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";
import { formatarDataBR } from "@/utils/formatDate";
import { Spreadsheet } from "@/screens/private/list-product-supplies/ListProductSupplies";
import useSpreadsheetsHook from "@/hooks/useSpreadsheetHook";
import {  useToast } from "@/hooks/use-toast";

interface TableSpreadSheetsSupplierProps {
  spreadsheet: Spreadsheet[];
  fetchSpreadsheets: () => void;
  token: string;
}

export interface Marca {
  id: string;
  name: string;
}

export interface MarcasPorFornecedor {
  supplierId: string;
  marcas: Marca[];
}

export function TableProductSupplier({
  spreadsheet,
  token,
  fetchSpreadsheets,
}: TableSpreadSheetsSupplierProps) {
  const { toast } = useToast();
  const { deleleSpreadsheets } = useSpreadsheetsHook();

  const HandleDeleteSpreadSheets = async (id: string) => {
    try {
      const response = await deleleSpreadsheets(id, token);
      if (response?.status === 200) {
        toast({
          title: "Lista deletada com sucesso",
          description: "Lista deletada com sucesso!",
          duration: 2000,
        });

        fetchSpreadsheets();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-card border border-border dark:border-none rounded-2xl min-h-[calc(100vh-200px)] max-h-[calc(100vh-200px)] overflow-y-auto">
      <Table className="rounded-lg bg-card">
        <TableHeader>
          <TableRow className="border-b border-border">
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Data <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Fornecedor <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Arquivo <ArrowDownUp className="h-4 w-4" />
              </div>
            </TableHead>
            <TableHead className="text-center text-foreground border-r border-border">
              <div className="flex justify-center items-center gap-2">
                Produtos <ArrowDownUp className="h-4 w-4" />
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

        <TableBody className="min-h-screen">
          {spreadsheet.map((spread) => (
            <TableRow key={spread.id} className="bg-black">
              <TableCell className="font-medium text-center">
                <div className="flex flex-col gap-1">
                  {formatarDataBR(spread.created_at)}
                </div>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex justify-center">
                  <div className="p-2 h-6 border border-foreground/30 rounded-full bg-white text-black flex items-center justify-center font-medium capitalize">
                    {spread.supplier.name}
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex flex-col gap-1">{spread.nomeArquivo}</div>
              </TableCell>

              <TableCell className="text-center">
                <div className="flex flex-col gap-1">
                  {spread.products.length}
                </div>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex justify-center">
                  <div className="p-2 h-6 border border-foreground/30 rounded-full bg-white text-black flex items-center justify-center font-medium capitalize">
                    {spread.supplier.category}
                  </div>
                </div>
              </TableCell>
              <TableCell className="flex gap-2 justify-center items-center">
                <Button
                  className="rounded-full border h-10 w-10 p-0 border-red-500 hover:opacity-80 hover:bg-opacity-80"
                  onClick={() => HandleDeleteSpreadSheets(spread.id)}
                >
                  <Trash className="h-4 w-4 text-red-500" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
