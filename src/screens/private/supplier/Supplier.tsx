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
import { TableSupplier } from "@/components/tableSupplier";
import useSupplierHook from "@/hooks/useSupplierHook";
import { DialogDescription } from "@radix-ui/react-dialog";
import { Form, Formik } from "formik";
import { initialValues } from "./form/initialValues";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { estadosBrasil } from "@/utils/states";
import { categoriasAmazon } from "@/utils/categories";
import { validationSchema } from "./form/validationSchema";
import { formatCNPJ, unmaskCNPJ } from "@/utils/formatCnpj";
import { useToast } from "@/hooks/use-toast";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

interface Brand {
  id: string;
  name: string;
}

export interface Supplier {
  id: string;
  name: string;
  status: "ACTIVE" | "INACTIVE" | string;
  cnpj: string;
  state: string;
  site: string;
  category: string;
  number: string;
  notes: string;
  created_at: string;
  updated_at: string;
  _count: {
    supplierProducts: number;
  };
  brands: Brand[];
}

export interface FornecedorFormValues {
  name: string;
  cnpj: string;
  state: string;
  site: string;
  number: string;
  category: string;
  notes: string;
  status: string;
}

export default function Supplier() {
  const [openFilter, setOpenFilter] = useState<boolean>(false);
  const [openModalCreateSupplies, setOpeModalCreateSupplies] =
    useState<boolean>(false);
  const [filters, setFilters] = useState({
    name: "",
    qtdMin: "",
    qtdMax: "",
    brand: "",
    category: "",
  });
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const { getSupplier, createSupplies, deleteSupplies } = useSupplierHook();
  const { toast } = useToast();
  const token = localStorage.getItem("token") || "";

  useEffect(() => {
    fetchSupplier();
  }, []);

  const fetchSupplier = async () => {
    try {
      const response = await getSupplier(token);
      setSuppliers(response!.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreateSupplies = async (
    values: FornecedorFormValues,
    {
      setSubmitting,
      resetForm,
    }: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => {
    try {
      const response = await createSupplies(token, values);
      if (response?.status === 201) {
        toast({
          title: "Fornecedor criado",
          description: "Fornecedor criado com sucesso!",
          duration: 2000,
        });
        fetchSupplier();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setSubmitting(false);
      resetForm();
      setOpeModalCreateSupplies(false);
    }
  };

  const deleteOneSupplies = async (id: string) => {
    try {
      const response = await deleteSupplies(token, id);
      if (response?.status === 200) {
        toast({
          title: "Fornecedor deletado",
          description: "Fornecedor deletado com sucesso!",
          duration: 2000,
        });
        fetchSupplier();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const filteredSuppliers = suppliers.filter((sup) => {
    const matchMax =
      filters.qtdMax === "" ||
      sup._count.supplierProducts <= Number(filters.qtdMax);

    const matchMin =
      filters.qtdMin === "" ||
      sup._count.supplierProducts >= Number(filters.qtdMin);

    const matchCategory =
      filters.category === "" ||
      sup.category.toLowerCase().includes(filters.category.toLowerCase());

    const matchName =
      filters.name === "" ||
      sup.name.toLowerCase().includes(filters.name.toLowerCase());

    const matchBrand =
      filters.brand === "" ||
      sup.brands.some((brand) =>
        brand.name.toLowerCase().includes(filters.brand.toLowerCase())
      );

    return matchMin && matchMax && matchCategory && matchName && matchBrand;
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
          <div className="px-4 md:px-8 py-4 w-full max-w-full overflow-x-hidden sm:px-4 sm:py-2 xs:px-2 xs:py-2">
            <div className="flex sm:flex-row flex-col sm:items-center sm:justify-between items-start gap-4 sm:gap-0 pb-3 mt-2 md:mt-2">
              <h1 className="font-bold text-xl md:text-2xl w-full md:w-auto">Fornecedores</h1>

              <div className="flex md:flex-row sm:flex-row sm:items-center sm:gap-8 sm:w-auto flex-col gap-4 w-full">
                <div
                  className={`relative border border-border rounded-xl bg-card transition-all sm:px-4 md:left-[4%] md:w-auto w-full px-2 left-0`}
                >
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-gray-400" />
                  </div>
                  <Input
                    type="text"
                    className="pl-6 py-2.5 bg-transparent text-white border-0 rounded-full placeholder:text-gray-500"
                    name="name"
                    value={filters.name}
                    onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                    placeholder="Busque fornecedores"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    className={`flex gap-2 rounded-xl border border-border ${openFilter ? "bg-red-500" : "bg-card"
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
                    open={openModalCreateSupplies}
                    onOpenChange={setOpeModalCreateSupplies}
                  >
                    <DialogTrigger asChild>
                      <Button className="flex gap-2 gradient-primary rounded-xl text-black">
                        <PlusCircle className="h-4 w-4" />
                        Adicionar Fornecedor
                      </Button>
                    </DialogTrigger>
                    <DialogContent className=" border border-border flex flex-col gap-10">
                      <DialogHeader>
                        <DialogTitle>Adicionar Fornecedor</DialogTitle>
                        <DialogDescription>
                          Preencha as informações e adicione um fornecedor
                        </DialogDescription>
                      </DialogHeader>

                      <Formik
                        initialValues={initialValues}
                        onSubmit={handleCreateSupplies}
                        validationSchema={validationSchema}
                      >
                        {({
                          isSubmitting,
                          handleSubmit,
                          handleBlur,
                          handleChange,
                          values,
                          errors,
                          touched,
                          setFieldValue,
                        }) => {
                          return (
                            <Form className="flex flex-col gap-4">
                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Nome do Fornecedor</p>
                                  <Input
                                    className="border rounded-xl border-border bg-card"
                                    placeholder="Nome do fornecedor"
                                    name="name"
                                    value={values.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />

                                  {errors.name && touched.name ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.name}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>

                                <div className="flex-1">
                                  <p>CNPJ</p>
                                  <Input
                                    className="border rounded-xl border-border bg-card"
                                    placeholder="000.000.000/0000-00"
                                    name="document"
                                    value={formatCNPJ(values.cnpj)} // visual
                                    onChange={(e) => {
                                      const raw = unmaskCNPJ(e.target.value);

                                      setFieldValue("cnpj", raw); // salva limpo
                                    }}
                                    onBlur={handleBlur}
                                  />
                                  {errors.cnpj && touched.cnpj ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.cnpj}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Estado</p>
                                  <Select
                                    name="state"
                                    value={values.state}
                                    onValueChange={(value) =>
                                      setFieldValue("state", value)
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
                                        {estadosBrasil.map((estado, index) => (
                                          <SelectItem
                                            key={index}
                                            value={estado.value}
                                            className="cursor-pointer hover:bg-foreground/30"
                                          >
                                            {estado.name}
                                          </SelectItem>
                                        ))}
                                      </SelectGroup>
                                    </SelectContent>
                                  </Select>
                                  {errors.state && touched.state ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.state}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>

                                <div className="flex-1">
                                  <p>Site</p>
                                  <Input
                                    className="border rounded-xl border-border bg-card"
                                    placeholder="https://sitedofornecedor.com.br"
                                    value={values.site}
                                    name="site"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />

                                  {errors.site && touched.site ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.site}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Whatsapp</p>
                                  <Input
                                    className="border rounded-xl border-border bg-card"
                                    placeholder="+55 00 00000-0000"
                                    value={values.number}
                                    name="number"
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />

                                  {errors.number && touched.number ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.number}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>

                                <div className="flex-1">
                                  <p>Categoria</p>
                                  <Select
                                    value={values.category}
                                    onValueChange={(value) =>
                                      setFieldValue("category", value)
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

                                  {errors.category && touched.category ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.category}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <div className="flex-1">
                                  <p>Notas</p>
                                  <Input
                                    className="border rounded-xl border-border bg-card"
                                    placeholder="Ex: Lote 1"
                                    name="notes"
                                    value={values.notes}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                  />

                                  {errors.notes && touched.notes ? (
                                    <p style={{ color: "red", fontSize: 14 }}>
                                      {errors.notes}
                                    </p>
                                  ) : (
                                    <p> </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex justify-between">
                                <Button
                                  className="bg-red-500"
                                  onClick={() => setOpeModalCreateSupplies(false)}
                                  type="button"
                                >
                                  Cancelar
                                </Button>
                                <Button
                                  disabled={isSubmitting}
                                  onSubmit={() => handleSubmit()}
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
                className={`flex flex-col md:flex-row items-start md:items-center gap-4 transition-all duration-300 ease-in-out mb-4`}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                  <p>Produtos</p>
                  <div className="flex gap-2 border bg-card text-gray-500 border-border rounded-xl items-center">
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
                      className="bg-transparent focus:outline-none w-20 text-gray-500"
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

                <div className="flex flex-col gap-2 sm:flex-row sm:gap-5">
                  <div className="flex flex-col md:flex-row md:items-center items-start">
                    <p>Marca</p>

                    <div
                      className={`relative border border-border rounded-xl bg-card px-2 sm:px-4 transition-all left-0 sm:left-[5%] w-full sm:w-auto`}
                    >
                      <div className="absolute inset-y-0 left-2 sm:left-3 flex items-center pointer-events-none">
                        <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                      </div>
                      <Input
                        type="text"
                        placeholder="Busque Marcas"
                        className="pl-6 py-2 bg-transparent text-gray-500 border-0 rounded-xl placeholder:text-gray-500 text-sm sm:text-base"
                        value={filters.brand}
                        onChange={(e) =>
                          setFilters({ ...filters, brand: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center items-start">
                    <p>Categoria</p>

                    <div
                      className={`relative border border-border rounded-xl bg-card px-2 sm:px-4 transition-all left-0 sm:left-[5%] w-full sm:w-auto`}
                    >
                      <div className="absolute inset-y-0 left-2 sm:left-3 flex items-center pointer-events-none">
                        <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                      </div>
                      <Input
                        type="text"
                        placeholder="Busque produtos"
                        className="pl-6 py-2 bg-transparent text-gray-500 border-0 rounded-xl placeholder:text-gray-500 text-sm sm:text-base"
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
                    className="flex ml-2 gap-2 items-center bg-card rounded-xl hover:bg-card/80 border border-border"
                    onClick={() =>
                      setFilters({
                        name: "",
                        qtdMin: "",
                        qtdMax: "",
                        brand: "",
                        category: "",
                      })
                    }
                  >
                    <Eraser className="h-4 w-4" /> Limpar
                  </Button>
                </div>
              </div>
            )}

            <TableSupplier
              suppliers={filteredSuppliers}
              token={token}
              deleteOneSupplies={deleteOneSupplies}
              onFetchSupplier={fetchSupplier}
            />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
