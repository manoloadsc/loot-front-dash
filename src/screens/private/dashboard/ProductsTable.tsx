import { Card } from "@/components/ui/card";
import { formatCurrencyBRL } from "@/utils/formatNumber";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import NewBatch from "@/components/modalNewBatch/NewBatch";
import { useState } from "react";
import { formatarDataBR } from "@/utils/formatDate";
import NoHaveProduct from "@/components/noHaveProducts/noHaveProducts";
// import { SellerProduct } from "@/types/dashboardTypes";

interface ProductsTableProps {
  data: any[];
  setSkip: (value: number) => void;
  take: number;
  skip: number;
  total: number;
  token: string;
  sellerId: string;
  showDetails: boolean;
  getStockData: () => void;
}

export const ProdutosTable = ({
  data,
  setSkip,
  skip,
  take,
  sellerId,
  token,
  showDetails,
  getStockData,
}: ProductsTableProps) => {
  const [open, setOpen] = useState(false);
  const [selectedAsin, setSelectedAsin] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "price" | "asin" | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const currentPage = Math.floor(skip / take) + 1;
  const totalPages = Math.ceil(data.length / take);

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

  const goToPage = (page: number) => {
    const newSkip = (page - 1) * take;
    setSkip(newSkip);
  };

  return (
    <div className="relative">
      <Card className="rounded-b-none rounded-t-2xl relative border w-full border-border dark:border-none flex flex-col bg-card min-h-[calc(100vh-200px)] max-h-[calc(100vh-200px)] overflow-y-scroll thin-scrollbar">
        <NewBatch
          open={open}
          setOpen={setOpen}
          token={token}
          sellerId={sellerId}
          setSelectedAsin={setSelectedAsin}
          asin={selectedAsin}
          getStockData={getStockData}
        />

        {sortedData.length === 0 ? (
          <div className="flex-1 flex items-center justify-center w-full h-full flex-col">
            <NoHaveProduct link="https://lottie.host/2828b188-cabe-4cfb-b14b-807baa8dcf6d/gqa32grLET.lottie" />

            <div className="w-80 flex flex-col items-center justify-center">
              <h1 className="font-bold text-center">
                Não foi encontrado produtos no seu inventários da Amazon!
              </h1>

              <p className="text-xs text-center text-foreground">
                Adicione produtos ou vincule sua loja e seus produtos apareceram
                aqui...
              </p>
            </div>
          </div>
        ) : (
          <table className="w-full text-sm table-auto">
            <thead className="bg-card border-y border-border">
              <tr className="">
                <th
                  className="p-4 text-center w-[35%] border-r cursor-pointer border-border"
                  onClick={() => handleSort("name")}
                >
                  Produto ⇅
                </th>
                <th className="p-4 text-center border-r border-border">
                  SKU Interno{" "}
                </th>
                <th className="p-4 text-center border-r border-border">
                  SKU Externo{" "}
                </th>
                <th
                  className="p-4 text-center border-r cursor-pointer border-border"
                  onClick={() => handleSort("asin")}
                >
                  ASIN ⇅
                </th>
                <th
                  className="p-4 text-center cursor-pointer"
                  onClick={() => handleSort("price")}
                >
                  Preço ⇅
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData
                .slice(skip, skip + take)
                .map((value) => (
                  <tr
                    className="border-b border-border align-center text-center"
                    key={value.asin}
                  >
                    <td className="p-4 flex gap-4">
                      <div className="w-20 aspect-square overflow-hidden rounded-md bg-gray-100">
                        <img
                          src={value.details?.image ?? " "}
                          alt="Produto"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-center gap-2">
                        <p className="font-semibold w-[300px] truncate">
                          {value.details?.name}
                        </p>
                        <div className="flex items-center gap-2">
                          {value.batches.length > 0 ? (
                            <div className="flex gap-2 items-center">
                              <span className="bg-green-500 text-black text-xs rounded-lg px-3 py-1">
                                Vinculado
                              </span>

                              <span className="text-xs text-muted-foreground">
                                Desde{" "}
                                {formatarDataBR(value.batches[0].linkedAt)}
                              </span>
                            </div>
                          ) : (
                            <div className="flex gap-2 items-center">
                              <span className="bg-yellow-500 text-black text-xs rounded-lg px-3 py-1">
                                Não vinculado
                              </span>

                              <Button
                                className="border border-border bg-background rounded-xl flex gap-2 items-center hover:bg-card "
                                onClick={() => {
                                  setOpen(true);
                                  setSelectedAsin(value.asin);
                                }}
                              >
                                <Share2 className="h-4 w-4" />
                                Vincular Produto
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {value.batches.length > 0
                        ? showDetails
                          ? value.skuInternal
                          : "****"
                        : "Não vinculado"}
                    </td>
                    <td className="p-4">
                      {showDetails ? value.skuExternal : "****"}
                    </td>
                    <td className="p-4">{showDetails ? value.asin : "****"}</td>
                    <td className="p-4">
                      {showDetails && value.orderItems?.[0]
                        ? formatCurrencyBRL(value.orderItems[0].price)
                        : "****"}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </Card>
      <div className="flex bg-[#F2F2F3] dark:bg-[#121212] stick bottom-0 w-full h-14 rounded-b-2xl">
        <Pagination className="p-4">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) goToPage(currentPage - 1);
                }}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>

            {currentPage > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}

            {currentPage > 1 && (
              <PaginationItem>
                <PaginationLink
                  isActive={false}
                  onClick={(e) => {
                    e.preventDefault();
                    goToPage(currentPage - 1);
                  }}
                >
                  {currentPage - 1}
                </PaginationLink>
              </PaginationItem>
            )}

            <PaginationItem>
              <PaginationLink isActive onClick={(e) => e.preventDefault()}>
                {currentPage}
              </PaginationLink>
            </PaginationItem>

            {currentPage < totalPages && (
              <PaginationItem>
                <PaginationLink
                  onClick={(e) => {
                    e.preventDefault();
                    goToPage(currentPage + 1);
                  }}
                >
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
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages) goToPage(currentPage + 1);
                }}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default ProdutosTable;
