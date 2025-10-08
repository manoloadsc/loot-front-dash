import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eraser, Search, SlidersHorizontal, XCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { DialogDescription } from "@radix-ui/react-dialog";
import { useToast } from "@/hooks/use-toast";
import useSpreadsheetsHook from "@/hooks/useSpreadsheetHook";
import { TableProductSupplier } from "@/components/tableProductsSupplies";
import { Form, Formik } from "formik";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categoriasAmazon } from "@/utils/categories";
import { initialValues } from "./form/initialValues";
import { planilhaValidationSchema } from "./form/validationSchema";
import useSupplierHook from "@/hooks/useSupplierHook";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export interface Supplier {
  id: string;
  name: string;
  cnpj: string;
  category: string;
}

export interface Product {
  id: string;
  asin: string;
  nome: string;
  description: string;
  price: number;
  spreadsheetId: string;
  brandId: string;
  created_at: string;
  updated_at: string;
}

export interface Spreadsheet {
  id: string;
  supplierId: string;
  nomeArquivo: string;
  dataUpload: string;
  created_at: string;
  updated_at: string;
  supplier: Supplier;
  products: Product[];
}

export interface PlanilhaFormValues {
  supplierId: string;
  categoria: string;
  file: File | null;
}

export default function ListProductSupplies() {
  const [openFilter, setOpenFilter] = useState<boolean>(false);
  const [openModalAddSpread, setOpeModalAddSpread] = useState<boolean>(false);
  const [filters, setFilters] = useState({
    name: "",
    qtdMin: "",
    qtdMax: "",
    supplier: "",
    category: "",
  });
  const [spreadsheet, setSpreadSheet] = useState<Spreadsheet[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const { toast } = useToast();
  const { getAllSpreadsheets, addSpreadSheet } = useSpreadsheetsHook();
  const { getSupplier } = useSupplierHook();
  const token = localStorage.getItem("token") || "";

  useEffect(() => {
    fetchSpreadsheets();
    fetchSupplier();
  }, []);

  const fetchSpreadsheets = async () => {
    try {
      const response = await getAllSpreadsheets(token);
      setSpreadSheet(response?.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchSupplier = async () => {
    try {
      const response = await getSupplier(token);
      setSuppliers(response!.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddSpreadSheets = async (
    values: PlanilhaFormValues,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    try {
      const response = await addSpreadSheet(token, values);
      if (response?.status === 201) {
        toast({
          title: "Planilha adicionada com sucesso",
          description: "Planilha adicionada com sucesso!",
          duration: 2000,
        });
        fetchSpreadsheets();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setSubmitting(false);
      setOpeModalAddSpread(false);
      resetForm();
    }
  };

  const filteredSpreadSheet = spreadsheet.filter((sup) => {
    const matchMax =
      filters.qtdMax === "" ||
      sup.products.length <= Number(filters.qtdMax);

    const matchMin =
      filters.qtdMin === "" ||
      sup.products.length >= Number(filters.qtdMin);

    const matchCategory =
      filters.category === "" ||
      sup.supplier.category.toLowerCase().includes(filters.category.toLowerCase());

    const matchName =
      filters.name === "" ||
      sup.supplier.name.toLowerCase().includes(filters.name.toLowerCase());

    const matchSupplier =
      filters.supplier === "" ||
      sup.supplier.name.toLowerCase().includes(filters.supplier)

    return matchMin && matchMax && matchCategory && matchName && matchSupplier;
  });

  return (
    <>
      <SidebarProvider className="overflow-y-auto">
        <AppSidebar />
        <SidebarInset className="overflow-y-auto">
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4 justify-between">
            <SidebarTrigger className="h-4 w-4" />

            <div className="flex items-center gap-4">
              <ModeToggle />

              {/* {notificationDrawer ? (
              <NotificationDrawer
                className="hover:bg-accent"
                hasMore={hasMore}
                isLoading={isLoading}
                lastItemRef={lastItemRef}
                deleteNotification={deleteNotification}
                data={notifications}
              />
            ) : (
              <NotificationProductsDropdown
                className="hover:bg-accent"
                lastItemRef={lastItemRef}
                hasMore={hasMore}
                deleteNotification={deleteNotification}
                isLoading={isLoading}
                data={notifications}
              />
            )} */}
            </div>
          </header>
          <div className="px-4 py-4">
            <div className="flex flex-col gap-4 md:flex-row justify-between pb-3">
              <h1 className="font-bold text-xl md:text-2xl">Listas de Produtos</h1>

              <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
                <div
                  className={`relative w-full border border-border rounded-xl bg-card px-4 transition-all left-0 md:left-[5%]`}
                >
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-gray-400" />
                  </div>
                  <Input
                    type="text"
                    className="pl-6 py-2.5 bg-transparent text-white border-0 placeholder:text-gray-500"
                    name="name"
                    value={filters.name}
                    onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                    placeholder="Busque planilhas"
                  />
                </div>

                <div className="flex gap-2 w-full">
                  <Button
                    className={`flex gap-2 rounded-lg border border-border ${openFilter ? "bg-red-500" : "bg-card"
                      }`}
                    onClick={() => setOpenFilter(!openFilter)}
                  >
                    {openFilter ? (
                      <>
                        <XCircle className="mr-2" />
                        Fechar
                      </>
                    ) : (
                      <>
                        <SlidersHorizontal className="mr-2" />
                        Filtrar
                      </>
                    )}
                  </Button>
                  <Dialog
                    open={openModalAddSpread}
                    onOpenChange={setOpeModalAddSpread}
                  >
                    <DialogTrigger asChild>
                      <Button className="flex gap-2 gradient-primary rounded-xl text-black w-full md:w-auto">
                        <PlusCircle className="h-4 w-4" />
                        Adicionar Planilha
                      </Button>
                    </DialogTrigger>
                    <DialogContent className=" border border-border flex flex-col gap-4 rounded-2xl">
                      <DialogHeader>
                        <DialogTitle className="text-start">Adicionar Planilha</DialogTitle>
                        <DialogDescription className="text-xs text-start">
                          Envie o catalogo do seu fornecedor aqui
                        </DialogDescription>
                      </DialogHeader>

                      <Formik
                        initialValues={initialValues}
                        onSubmit={handleAddSpreadSheets}
                        validationSchema={planilhaValidationSchema}
                      >
                        {({
                          isSubmitting,
                          handleBlur,
                          values,
                          errors,
                          touched,
                          setFieldValue,
                        }) => {
                          return (
                            <Form className="flex flex-col gap-4">
                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Fornecedor</p>
                                  <Select
                                    value={values.supplierId}
                                    onValueChange={(value) =>
                                      setFieldValue("supplierId", value)
                                    }
                                  >
                                    <SelectTrigger className="bg-card border border-border rounded-xl">
                                      <SelectValue placeholder="Selecione um valor" />
                                    </SelectTrigger>
                                    <SelectContent
                                      side="bottom"
                                      align="center"
                                      className="text-foreground border-none"
                                    >
                                      <SelectGroup className="w-full flex flex-col gap-2 cursor-pointer max-h-60 overflow-auto">
                                        {suppliers.map((sup, index) => (
                                          <SelectItem
                                            key={index}
                                            value={sup.id}
                                            className="cursor-pointer hover:bg-foreground/30"
                                          >
                                            {sup.name}
                                          </SelectItem>
                                        ))}
                                      </SelectGroup>
                                    </SelectContent>
                                  </Select>

                                  {errors.supplierId && touched.supplierId ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.supplierId}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Categoria</p>
                                  <Select
                                    value={values.categoria}
                                    onValueChange={(value) =>
                                      setFieldValue("categoria", value)
                                    }
                                  >
                                    <SelectTrigger className="bg-card border border-border rounded-xl">
                                      <SelectValue placeholder="Selecione um valor" />
                                    </SelectTrigger>
                                    <SelectContent
                                      side="bottom"
                                      align="center"
                                      className="text-foreground border-none"
                                    >
                                      <SelectGroup className="w-full flex flex-col gap-2 cursor-pointer max-h-60 overflow-auto">
                                        {categoriasAmazon.map((cat, index) => (
                                          <SelectItem
                                            key={index}
                                            value={cat.value}
                                            className="cursor-pointer hover:bg-foreground/30"
                                          >
                                            {cat.name}
                                          </SelectItem>
                                        ))}
                                      </SelectGroup>
                                    </SelectContent>
                                  </Select>

                                  {errors.categoria && touched.categoria ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.categoria}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Faça o Upload</p>

                                  <Input
                                    name="file"
                                    onBlur={handleBlur}
                                    type="file"
                                    onChange={(event) => {
                                      const file =
                                        event.currentTarget.files?.[0] || null;
                                      setFieldValue("file", file);
                                    }}
                                    accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                                    className="border border-border text-start rounded-xl bg-card text-emerald-500 file:text-foreground file:bg-transparent file:border-none file:mr-2"
                                  />

                                  {errors.file && touched.file ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.file}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex justify-between">
                                <Button
                                  onClick={() => setOpeModalAddSpread(false)}
                                  className="bg-red-500"
                                  type="button"
                                >
                                  Cancelar
                                </Button>
                                <Button
                                  disabled={isSubmitting}
                                  type="submit"
                                  className="bg-emerald-500"
                                >
                                  Criar
                                </Button>
                              </div>
                            </Form>
                          );
                        }}
                      </Formik>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
            {openFilter && (
              <div
                className={`flex flex-col md:flex-row items-start md:items-center mb-4 gap-4 transition-all duration-300 ease-in-out transform`}
              >
                <div className="flex items-center gap-2">
                  <p>Produtos</p>
                  <div className="flex gap-2 border border-border bg-card text-gray-500 rounded-xl items-center">
                    <Input
                      className="bg-transparent focus:outline-none w-20 text-gray-500 border-none"
                      name="priceMin"
                      type="number"
                      placeholder="Min"
                      value={filters.qtdMin}
                      onChange={(e) =>
                        setFilters({ ...filters, qtdMin: e.target.value })
                      }
                    />
                    <div className="text-gray-500 font-bold text-xl">››</div>
                    <Input
                      className="bg-transparent focus:outline-none w-20 text-gray-500 border-none"
                      name="priceMax"
                      type="number"
                      placeholder="Max"
                      value={filters.qtdMax}
                      onChange={(e) =>
                        setFilters({ ...filters, qtdMax: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex items-center">
                    <p>Fornecedor</p>

                    <div
                      className={`relative border border-border rounded-xl bg-card px-4 transition-all left-[5%]`}
                    >
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-gray-400" />
                      </div>
                      <Input
                        type="text"
                        placeholder="Busque fornecedores"
                        className="pl-6 bg-transparent text-gray-500 border-0 rounded-xl placeholder:text-gray-500"
                        value={filters.supplier}
                        onChange={(e) =>
                          setFilters({ ...filters, supplier: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <p>Categoria</p>

                    <div
                      className={`relative border border-border rounded-xl bg-card px-4 transition-all left-[5%]`}
                    >
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-gray-400" />
                      </div>
                      <Input
                        type="text"
                        placeholder="Busque produtos"
                        className="pl-6 bg-transparent text-gray-500 border-0 rounded-xl placeholder:text-gray-500"
                        value={filters.category}
                        onChange={(e) =>
                          setFilters({ ...filters, category: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Button
                    className="flex gap-2 border border-border ml-0 md:ml-4 items-center bg-card rounded-xl"
                    onClick={() =>
                      setFilters({
                        name: "",
                        qtdMin: "",
                        qtdMax: "",
                        supplier: "",
                        category: "",
                      })
                    }
                  >
                    <Eraser className="w-4 h-4" /> Limpar
                  </Button>
                </div>
              </div>
            )}
            <TableProductSupplier
              token={token}
              spreadsheet={filteredSpreadSheet}
              fetchSpreadsheets={fetchSpreadsheets}
            />
          </div>
          </SidebarInset>
          </SidebarProvider>
        </>
        );
}
