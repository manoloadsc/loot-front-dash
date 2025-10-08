import { Settings } from "lucide-react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from "./ui/dialog";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { Form, Formik } from "formik";
import { Input } from "./ui/input";
import { formatCNPJ, unmaskCNPJ } from "@/utils/formatCnpj";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { estadosBrasil } from "@/utils/states";
import { categoriasAmazon } from "@/utils/categories";
import { validationSchema } from "@/screens/private/supplier/form/validationSchema";
import useSupplierHook from "@/hooks/useSupplierHook";
import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { useToast } from "@/hooks/use-toast";

interface ModalDetailsProps {
  id: string;
  token: string;
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
  onFetchSupplier: () => void
}

export interface Brand {
  id: string;
  name: string;
}

interface Supplier {
  id: string;
  name: string;
  status: "ACTIVE" | "INACTIVE"; // ajuste conforme seus enums reais
  cnpj: string;
  state: string;
  site: string;
  category: string;
  number: string;
  notes: string;
  created_at: string; // pode ser `Date` se você estiver convertendo
  updated_at: string;
  _count: {
    supplierProducts: number;
  };
  brands: Brand[];
}

export interface Values {
  name: string;
  status: "ACTIVE";
  cnpj: string;
  state: string;
  site: string;
  category: string;
  number: string;
  notes: string;
}

export default function ModalDetailsSupplier({ id, token, openModal, setOpenModal, onFetchSupplier }: ModalDetailsProps) {
  const [supplier, setSupplier] = useState<Supplier>();
  const { getOneSupplier, updateOneSupplier } = useSupplierHook();
    const { toast } = useToast();

  useEffect(() => {
    fetchSupplier();
  }, [id]);

  const fetchSupplier = async () => {
    try {
      const response = await getOneSupplier(token, id);
      setSupplier(response!.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateSupplier = async (
    values: Values,
    {
      setSubmitting,
    }: { setSubmitting: (isSubmitting: boolean) => void;}
  ) => {
    try {
      const response = await updateOneSupplier(token, id, values);
      if (response?.status === 200) {
        toast({
          title: "Fornecedor atualizado",
          description: "Fornecedor atualizado com sucesso!",
          duration: 2000,
        });
        onFetchSupplier();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setSubmitting(false);
      setOpenModal(false)
    }
  };

  const initialValues: Values = {
    name: supplier?.name || "",
    status: "ACTIVE",
    cnpj: supplier?.cnpj || "",
    state: supplier?.state || "",
    site: supplier?.site || "",
    number: supplier?.number || "",
    category: supplier?.category || "",
    notes: supplier?.notes || "",
  };

  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogTrigger asChild>
        <Button className="rounded-xl border border-border h-10 w-10 p-0" onClick={() => setOpenModal(!openModal)}>
          <Settings className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-2xl border border-border">
        <DialogHeader>
          <DialogTitle>Detalhes do Fornecedor</DialogTitle>
          <DialogDescription className="text-xs">
            Veja ou edite as informações do seu fornecedor
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          onSubmit={handleUpdateSupplier}
          validationSchema={validationSchema}
          enableReinitialize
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
                      onValueChange={(value) => setFieldValue("state", value)}
                    >
                      <SelectTrigger className="bg-card border border-border rounded-xl">
                        <SelectValue placeholder="Selecione um valor" />
                      </SelectTrigger>
                      <SelectContent
                        side="bottom"
                        align="center"
                        className="text-foreground border-none"
                      >
                        <SelectGroup className="w-full flex flex-col gap-2 cursor-pointer max-h-60 overflow-auto thin-scrollbar">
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
                        <SelectGroup className="w-full flex flex-col gap-2 cursor-pointer max-h-60 overflow-auto thin-scrollbar">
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
                  <div className="flex-1 flex flex-col gap-1">
                    <p>Marcas</p>
                    {supplier ? (
                      supplier.brands.length > 0 ? (
                        <div className="flex gap-1 flex-wrap items-center">
                          {supplier.brands.map((brand) => (
                            <Badge
                              key={brand.id}
                              className="rounded-full h-8 bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf]"
                            >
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
                  </div>
                  <div className="flex-1">
                    <p>Produtos</p>
                    <Input
                      className="border rounded-xl border-border bg-card"
                      placeholder="+55 00 00000-0000"
                      value={supplier?._count.supplierProducts}
                      disabled
                    />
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
                  <Button className="bg-red-500">Cancelar</Button>
                  <Button
                    disabled={isSubmitting}
                    onSubmit={() => handleSubmit()}
                    className="bg-emerald-500"
                  >
                    Editar
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </DialogContent>
    </Dialog>
  );
}
