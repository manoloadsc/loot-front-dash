import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Package2, ShoppingBasket, Search } from "lucide-react";
import { useState } from "react";
import { EstoqueTable } from "@/screens/private/dashboard/StockTable";
import { ProdutosTable } from "@/screens/private/dashboard/ProductsTable";
import { useDashboardProduct } from "@/contexts/DashboardContextProducts";
import { Input } from "@/components/ui/input";
import SkeletonProductsDashboard from "@/components/skeletonDashboard/skeletonProductsDashboard";

export interface GetSellerStockFilters {
  limit?: number;        // Items per page
  page?: number;         // Page number
  sortOrder?: 'asc' | 'desc'; // Sorting order
  sortBy?: string;       // Field to sort by
  maxStock?: number;     // Maximum stock level
  minStock?: number;     // Minimum stock level
  brand?: string;        // Product brand
  category?: string;     // Product category
  search?: string;       // Search term
  sellerId: string;      // Required path param
}

export const ProductsDashboard = () => {
  const { token, sellerId, products, getStockData } = useDashboardProduct()
  const [showAllDetails, setShowAllDetails] = useState(true);
  const [selectedView, setSelectedView] = useState<'estoque' | 'produtos'>('estoque');
  const [filtersSearch, setFiltersSearch] = useState("")

  const [skip, setSkip] = useState(0);

  const filteredProducts = products?.filter((product) => {
    const query = filtersSearch.toLowerCase().trim();
    if (!query) return true;

    const name = product.details?.name?.toLowerCase() ?? "";
    const asin = product.details?.asin?.toLowerCase() ?? "";
    const sku = product.skuExternal?.toLowerCase() ?? "";

    return (
      name.includes(query) ||
      asin.includes(query) ||
      sku.includes(query)
    );
  }) || [];

  const [loading, setLoading] = useState(true);

  setTimeout(() => setLoading(false), 800);


  return loading ? (
    <SkeletonProductsDashboard />
  ) : (
    <div className="w-full px-2 py-2 space-y-4 sm:px-4 md:px-8 md:py-3">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <h1 className="text-2xl font-bold">
          {selectedView === 'estoque' ? 'Gerenciamento de Estoque' : 'Gerenciamento de Produto'}
        </h1>
        <div className="flex flex-col md:flex gap-2 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            <div
              className={`relative border border-border rounded-xl bg-card px-4 transition-all w-full md:w-auto`}
            >
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-foreground/50" />
              </div>
              <Input
                type="text"
                className="pl-6 bg-transparent text-foreground border-0 placeholder:text-foreground/50"
                name="name"
                placeholder="Nome, Asin, Sku"
                value={filtersSearch}
                onChange={(e) => setFiltersSearch(e.target.value)}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl border border-border bg-card"
              onClick={() => setShowAllDetails((prev) => !prev)}
            >
              {showAllDetails ? <EyeOff size={16} /> : <Eye size={16} />}
            </Button>
          </div>
          <div className="flex w-full sm:w-auto">
            <Button
              variant="outline"
              className={`rounded-l-xl rounded-r-none px-4 py-1 text-sm transition-colors gap-2 w-full ${selectedView === 'estoque' ? 'gradient-primary text-black hover:text-black/70' : 'hover:bg-card'}`}
              onClick={() => setSelectedView('estoque')}
            >
              <Package2 className="h-4 w-4" />
              Estoque
            </Button>
            <Button
              variant="outline"
              className={`rounded-r-xl rounded-l-none px-4 py-1 text-sm transition-colors gap-2 w-full ${selectedView === 'produtos' ? 'gradient-primary text-black hover:text-black/70' : 'hover:bg-card'}`}
              onClick={() => setSelectedView('produtos')}
            >
              <ShoppingBasket className="h-4 w-4" />
              Produtos
            </Button>
          </div>
        </div>
      </div>


      {selectedView === 'estoque' ? (
        <EstoqueTable
          data={filteredProducts.filter(product => product.batches.length > 0)}
          sellerId={sellerId}
          setSkip={setSkip}
          skip={skip}
          token={token}
          take={10}
          showDetails={showAllDetails}
        />
      ) : (
        <ProdutosTable
          data={filteredProducts.filter(products => !products.skuExternal.includes("Inativo"))}
          setSkip={setSkip}
          take={10}
          total={filteredProducts.filter(products => !products.skuExternal.includes("Inativo")).length}
          skip={skip}
          sellerId={sellerId}
          token={token}
          showDetails={showAllDetails}
          getStockData={getStockData}
        />
      )}
    </div>
  );
};

export default ProductsDashboard; 