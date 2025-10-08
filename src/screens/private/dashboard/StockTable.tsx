import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CircleEllipsis,
  Box,
  TriangleAlert,
  CirclePlus,
  Pencil,
  Trash,
} from "lucide-react";
import { Fragment, useState } from "react";
import { Batch } from "@/types/dashboardTypes";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useDashboardProduct } from "@/contexts/DashboardContextProducts";
import NoHaveProduct from "@/components/noHaveProducts/noHaveProducts";
import NewBatchExisting from "@/components/modalNewBatchExisting/newBatchExisting";
import useDashboardHook from "@/hooks/useDashboardHook";
import ModalConfirm from "@/components/modalConfirm/modalConfirm";
import { toast } from "@/hooks/use-toast";
import UpdateBatch from "@/components/updateBatch/UpdateBatch";

interface StockTableProps {
  data: any[];
  showDetails: boolean;
  setSkip: (value: number) => void;
  sellerId: string;
  token: string;
  take: number;
  skip: number;
}

export interface ProductDetails {
  asin: string;
  image: string;
  upc: string | null;
  category: string;
  subcategory: string;
  brand: string;
  model: string;
  weight: number;
  width: number;
  length: number;
  height: number;
}

export const EstoqueTable = ({
  data,
  sellerId,
  token,
  showDetails,
  take,
  skip,
  setSkip
}: StockTableProps) => {
  const [expandedRow, setExpandedRow] = useState<{
    index: number | null;
    type: 'details' | 'batches' | null;
  }>({ index: null, type: null });
  const [activeBatchId, setActiveBatchId] = useState<string | null>(null);
  const [openModalNewBatch, setOpenModalNewBatch] = useState<boolean>(false);
  const [openModalAlert, setOpenModalAlert] = useState<boolean>(false);
  const [openModalUpdateBatch, setOpenModalUpdateBatch] =
    useState<boolean>(false);
  const [selectIdBatch, setSelectedIdBatch] = useState("");
  const [selectedAsin, setSelectedAsin] = useState<string>("");
  const [sortBy, setSortBy] = useState<"name" | "price" | "asin" | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const { deleteBatch } = useDashboardHook();

  const { getStockData } = useDashboardProduct();
  const currentPage = Math.floor(skip / take) + 1;
  const totalPages = Math.ceil(data.length / take);

  const deleteBatchById = async (id: string) => {
    const response = await deleteBatch(sellerId, token, id);
    if (response?.status === 200) {
      toast({
        title: "Lote deletado com sucesso!",
        description: "O lote foi deletado com sucesso.",
      });
      getStockData();
    }
  };

  const quantityItemsTotal = (batches: Batch[]) => {
    return batches.reduce((acc, item) => acc + Number(item.currentQuantity), 0);
  };

  const sortedData = sortBy
    ? [...data].sort((a, b) => {
      const aVal =
        sortBy === "price"
          ? a.orderItems?.[0]?.price ?? 0
          : a[sortBy]?.toString().toLowerCase();
      const bVal =
        sortBy === "price"
          ? b.orderItems?.[0]?.price ?? 0
          : b[sortBy]?.toString().toLowerCase();

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    })
    : [...data];

  const handleSort = (field: "name" | "price" | "asin") => {
    if (sortBy !== field) {
      setSortBy(field);
      setSortOrder("asc");
    } else {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else if (sortOrder === "desc") {
        setSortBy(null);
        setSortOrder("asc");
      }
    }
  };

  const pageData = sortedData.slice(skip, skip + take);

  const goToPage = (page: number) => {
    const newSkip = (page - 1) * take;
    setSkip(newSkip);
  };

  return (
    <div className="relative">
      <Card className="rounded-b-none rounded-t-2xl flex flex-col border border-border dark:border-none bg-card overflow-x-auto min-h-[calc(100vh-200px)] max-h-[calc(100vh-200px)] thin-scrollbar">
        <NewBatchExisting
          open={openModalNewBatch}
          setOpen={setOpenModalNewBatch}
          asin={selectedAsin}
          sellerId={sellerId}
          token={token}
          setSelectedAsin={setSelectedAsin}
          getStockData={getStockData}
        />

        <ModalConfirm
          open={openModalAlert}
          setOpen={setOpenModalAlert}
          onDelete={deleteBatchById}
          setSelectedIdBatch={setActiveBatchId}
          id={selectIdBatch}
        />

        <UpdateBatch
          batchId={selectIdBatch}
          getStockData={getStockData}
          asin={selectedAsin}
          open={openModalUpdateBatch}
          setOpen={setOpenModalUpdateBatch}
          sellerId={sellerId}
          setSelectedAsin={setSelectedAsin}
          token={token}
        />

        {data.length === 0 ? (
          <div className="flex-1 flex items-center bg-card justify-center w-full h-full flex-col">
            <NoHaveProduct link="https://lottie.host/2828b188-cabe-4cfb-b14b-807baa8dcf6d/gqa32grLET.lottie" />

            <div className="w-80 flex flex-col items-center justify-center">
              <h1 className="font-bold text-center">
                Não foi encontrado produtos vinculados
              </h1>

              <p className="text-xs text-center text-foreground">
                Vincule seus produtos na aba “Produtos” e eles apareceram aqui.
              </p>
            </div>
          </div>
        ) : (
          <table className="w-full text-sm table-auto ">
            <thead>
              <tr className="border border-border rounded-2xl">
                <th
                  className="p-4 text-center w-[35%] cursor-pointer border-border"
                  onClick={() => handleSort("name")}
                >
                  Produto ⇅
                </th>
                <th
                  className="p-4 text-center border-x border-border cursor-pointer"
                  onClick={() => handleSort("price")}
                >
                  Preço ⇅
                </th>
                <th className="p-4 text-center border-x border-border cursor-pointer">
                  Estoque Atual ⇅
                </th>
                {/* <th className="p-4 text-center border-r-2 border-foreground/30">Giro do Estoque ⇅</th>}
                */}
                <th className="p-4 text-center">Recompra ⇅</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((item, index) => {
                if (item.batches.length > 0) {
                  return (
                    <Fragment key={item.details.id}>
                      <tr className="border-b border-border align-center text-center">
                        <td className="p-4 flex gap-4 items-center">
                          <div className="w-20 aspect-square overflow-hidden rounded-md bg-gray-100">
                            <img
                              src={item.details.image}
                              alt="Produto"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col justify-center gap-2 items-start">
                            <p className="font-semibold w-[200px] truncate">
                              {item.details.name}
                            </p>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-xl gap-2"
                                onClick={() => {
                                  const isOpen = expandedRow.index === index && expandedRow.type === "details";
                                  setExpandedRow({
                                    index: isOpen ? null : index,
                                    type: isOpen ? null : "details"
                                  });
                                }}
                              >
                                <CircleEllipsis className="h-4 w-4" />
                                {"Detalhes"}
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-xl gap-2"
                                onClick={() => {
                                  const isOpen = expandedRow.index === index && expandedRow.type === "batches";
                                  setExpandedRow({
                                    index: isOpen ? null : index,
                                    type: isOpen ? null : "batches"
                                  });
                                }}
                              >
                                <Box className="h-4 w-4" />
                                {activeBatchId === item.details.id
                                  ? "Ocultar Lotes"
                                  : "Ver Lotes"}
                              </Button>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      className={`rounded-xl w-8 h-8 ${quantityItemsTotal(item.batches) <= 10
                                        ? "text-yellow-500 border-yellow-500"
                                        : ""
                                        } `}
                                    >
                                      <TriangleAlert className="h-3 w-3" />
                                    </Button>
                                  </TooltipTrigger>
                                  {quantityItemsTotal(item.batches) <= 10 ? (
                                    <TooltipContent>
                                      <p>Produto com alerta de estoque</p>{" "}
                                      {/* personalize aqui */}
                                    </TooltipContent>
                                  ) : (
                                    <TooltipContent>
                                      <p>Produto sem alerta de estoque</p>{" "}
                                      {/* personalize aqui */}
                                    </TooltipContent>
                                  )}
                                </Tooltip>
                              </TooltipProvider>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          {showDetails && item.orderItems?.[0]
                            ? formatCurrencyBRL(item.orderItems[0].price)
                            : "****"}
                        </td>
                        <td className="p-4">
                          {showDetails
                            ? quantityItemsTotal(item.batches)
                            : "****"}
                        </td>
                        {/* <td className="p-4">{showDetails ? "30%" : "****"}</td> */}
                        <td className="p-4">{showDetails ? item.stockTurnover15Days : "****"}</td>
                      </tr>

                      {expandedRow.index === index && expandedRow.type === "details" && (
                        <tr className="border-b border-border animate-accordion-down">
                          <td colSpan={5} className="p-4">
                            <div className="flex flex-wrap gap-8 justify-between w-full">
                              {/* Coluna da esquerda */}
                              <div className="flex flex-col gap-3 flex-1 justify-between">
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Asin:</strong>
                                  </p>
                                  <p>{item?.details.asin || "-"}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Upc:</strong>
                                  </p>
                                  <p>{item.details.upc || "-"}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Categoria:</strong>
                                  </p>
                                  <p>{item.details.category || "-"}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Sub Categoria:</strong>
                                  </p>
                                  <p>{item.details.subcategory || "-"}</p>
                                </div>
                              </div>

                              {/* Coluna da direita */}
                              <div className="flex flex-col gap-3 flex-1 justify-between">
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Modelo:</strong>
                                  </p>
                                  <p>{item.details.model || "-"}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Marca:</strong>
                                  </p>
                                  <p>{item.details.brand || "-"}</p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Peso:</strong>
                                  </p>
                                  <p>
                                    {item.details.weight
                                      ? `${item.details.weight.toFixed(1)} (kg)`
                                      : "-"}
                                  </p>
                                </div>
                                <div className="flex items-center justify-between">
                                  <p>
                                    <strong>Dimensões:</strong>
                                  </p>
                                  <p>
                                    {item.details.length &&
                                      item.details.width &&
                                      item.details.height
                                      ? `${item.details.length.toFixed(
                                        0
                                      )} x ${item.details.width.toFixed(
                                        0
                                      )} x ${item.details.height.toFixed(0)}`
                                      : "-"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}

                      {expandedRow.index === index && expandedRow.type === "batches" && (
                        <tr className="border-b border-border animate-accordion-down">
                          <td colSpan={5} className="p-8">
                            <div className="w-full flex justify-between">
                              <div>
                                <h1 className="text-xl font-bold">Lotes</h1>
                                <p>Gerencie todos os seus lotes</p>
                              </div>

                              <Button
                                onClick={() => {
                                  setOpenModalNewBatch(true);
                                  setSelectedAsin(item.details.asin);
                                }}
                                className="rounded-xl bg-background border-[#FFB800] flex gap-2 border"
                              >
                                <CirclePlus className="h-4 w-4" /> Adicionar
                                Lote
                              </Button>
                            </div>

                            <div className="w-full mt-4">
                              {/* Cabeçalho */}
                              <div className="grid grid-cols-6 text-xs font-semibold px-4">
                                <div className="text-start">NOME</div>
                                <div className="text-center">QTD</div>
                                <div className="text-center">CUSTO UNIT</div>
                                <div className="text-center">
                                  CUSTO ADICIONAL
                                </div>
                                <div className="text-center">
                                  QUANTIDADE VENDIDA
                                </div>
                                <div></div>
                              </div>

                              {/* Lotes */}
                              {item.batches.map((batch: any) => (
                                <div
                                  key={batch.id}
                                  className="grid grid-cols-6 items-center bg-card rounded-xl overflow-hidden px-2 py-4 mb-3 border border-border"
                                >
                                  <div className="flex items-center gap-2">
                                    <div className="w-20 aspect-square overflow-hidden rounded-md bg-gray-100">
                                      <img
                                        src={item.details.image}
                                        alt="Produto"
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                    <p className="font-semibold w-[200px] truncate">
                                      {batch.title}
                                    </p>
                                  </div>
                                  <div className="text-center">
                                    {batch.currentQuantity}
                                  </div>
                                  <div className="text-center">
                                    {formatCurrencyBRL(batch.cost)}
                                  </div>
                                  <div className="text-center">
                                    {formatCurrencyBRL(batch.additionalCost)}
                                  </div>
                                  <div className="text-center">{batch.quantityPurchased - batch.currentQuantity}</div>
                                  <div className="flex items-center justify-center gap-2">
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      disabled={batch.quantityPurchased - batch.currentQuantity > 0}
                                      className="h-10 w-10 rounded-xl border"
                                      onClick={() => {

                                        setOpenModalUpdateBatch(true);
                                        setSelectedIdBatch(batch.id);
                                        setSelectedAsin(item.details.asin);
                                      }}
                                    >
                                      <Pencil className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      disabled={batch.quantityPurchased - batch.currentQuantity > 0}
                                      variant="outline"
                                      size="icon"
                                      className="h-10 w-10 rounded-xl border border-red-500"
                                      onClick={() => {
                                        setOpenModalAlert(true);
                                        setSelectedIdBatch(batch.id);
                                      }}
                                    >
                                      <Trash className="h-4 w-4 text-red-500" />
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                }
              })}
            </tbody>
          </table>
        )}

      </Card>

      <div className="flex bg-[#F2F2F3] dark:bg-[#121212] stick bottom-0 w-full h-14 rounded-b-2xl">
        <Pagination className="p-4">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={() => currentPage > 1 && goToPage(currentPage - 1)}
              />
            </PaginationItem>

            {currentPage > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            {currentPage > 1 && (
              <PaginationItem>
                <PaginationLink href="#" onClick={() => goToPage(currentPage - 1)}>
                  {currentPage - 1}
                </PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink href="#" isActive>
                {currentPage}
              </PaginationLink>
            </PaginationItem>

            {currentPage < totalPages && (
              <PaginationItem>
                <PaginationLink href="#" onClick={() => goToPage(currentPage + 1)}>
                  {currentPage + 1}
                </PaginationLink>
              </PaginationItem>
            )}

            {currentPage < totalPages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={() =>
                  currentPage < totalPages && goToPage(currentPage + 1)
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default EstoqueTable;
