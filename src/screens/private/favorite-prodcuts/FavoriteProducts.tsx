import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { AvatarImage } from "@radix-ui/react-avatar";
import {
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@radix-ui/react-select";
import {
  PlusCircle,
  Search,
  ChevronDown,
  Settings,
  Trash,
  SquareArrowOutUpRight,
  Ghost,
  Pencil,
} from "lucide-react";
import useProductFavoriteHook from "@/hooks/useProductHook";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  UserStarProductListCreateRequestDto,
  UserStarProductResponseDto,
} from "@/client/api-back";
import listProductPicture from "@/assets/lista-produtos.jpg";
import { Checkbox } from "@/components/ui/checkbox";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/siderBar/AppSideBar";
import { ModeToggle } from "@/components/mode-togle";

export default function FavoriteProducts() {
  const [productsList, setProductsList] = useState<
    UserStarProductResponseDto[]
  >([]);
  const [idListSelected, setIdLIstSelected] = useState<number | null>(null);
  const [list, setList] = useState<any>([]);
  const [nameNewList, setNameNewList] = useState("");
  const [openMoveProductModal, setOpenMoveProductModal] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [editedId, setEditedId] = useState<number>(0);
  const [openModalUpdateName, setOpeModalUpdateName] = useState<boolean>(false);
  const [openModalCreateList, setOpeModalCreateList] = useState<boolean>(false);
  const [sortCriteria, setSortCriteria] = useState<string>("Ordenar por");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filteredProducts, setFilteredProducts] = useState(productsList);
  const [firstProductImages, setFirstProductImages] = useState<
    Record<number, string>
  >({});
  const [idListsProductAdded, setIdListsProductAdded] = useState<number[]>([]);
  const [productMoveId, setProductMoveId] = useState("");
  const token = localStorage.getItem("token") || "";
  const {
    getListsProductFavorite,
    createListProductfavorite,
    UpdateNameListProductFavorite,
    deleteListProductFavorite,
    getProductsFavorites,
    deleteProductFavorite,
    verifyListsProducts,
    moveToLists,
  } = useProductFavoriteHook();
  const { toast } = useToast();

  useEffect(() => {
    fetchList();
  }, []);

  useEffect(() => {
    fetchProduct();
  }, [idListSelected]);

  const fetchList = async () => {
    const response = await getListsProductFavorite(token);
    const fetchedLists = response.data.lists;
    setList(fetchedLists);
    const images: Record<number, string> = {};
    //@ts-ignore

    await Promise.all(
      fetchedLists.map(async (listItem: { id: number }) => {
        const res = await getProductsFavorites(1, 1, listItem.id, token); // perPage: 1

        const firstProduct = await res.data.data?.[0];

        images[listItem.id] = firstProduct?.productImageUrl;
      })
    );
    setFirstProductImages(images);
  };

  const fetchProduct = async () => {
    if (idListSelected) {
      const response = await getProductsFavorites(1, 10, idListSelected, token);
      setProductsList(response.data.data);
    }
  };

  const handleCreateListProductFavorite = async ({
    name,
  }: UserStarProductListCreateRequestDto) => {
    const response = await createListProductfavorite(token, name);
    if (response.status === 201) {
      setNameNewList("");
      toast({
        title: "Lista Criada",
        description: "Lista Criada com sucesso",
        duration: 2000,
      });
      setOpeModalCreateList(false);
      fetchList();
    }
  };

  const changeListName = async (listId: number, name: string) => {
    const response = await UpdateNameListProductFavorite(token, listId, name);
    if (response.status === 200) {
      setEditedName("");
      toast({
        title: "Nome Alterado",
        description: "Nome alterado com sucesso",
        duration: 2000,
      });
      setOpeModalUpdateName(false);
      fetchList();
    }
  };

  const handleDeleteListProductFavorite = async (listId: number) => {
    const response = await deleteListProductFavorite(token, listId);
    if (response?.status === 200) {
      fetchList();
      toast({
        title: "Lista Deletada",
        description: "Lista Deletada com sucesso",
        duration: 2000,
      });
    }
  };

  const deleteProductOneList = async (listId: number, productId: string) => {
    const response = await deleteProductFavorite(token, listId, productId);

    if (response.status === 200) {
      toast({
        title: "Produto deletado",
        description: "Produto deletado com sucesso",
        duration: 2000,
      });
      fetchProduct();
    }
  };

  const verifyProductsInList = async (url: string, productId: string) => {
    setProductMoveId(productId);
    if (url) {
      const response = await verifyListsProducts(token, url);
      const ids = response.data.lists.map(
        (item: { listId: number }) => item.listId
      );
      setIdListsProductAdded(ids);
    }
  };

  const handleMoveToLists = async (
    productId: string,
    fromListId: number,
    toListIds: number[]
  ) => {
    const response = await moveToLists(token, productId, fromListId, toListIds);
    setOpenMoveProductModal(false);
    fetchProduct();
    if (response.status === 201) {
      toast({
        title: "Produto movido com sucesso",
        description: "Produto movido para outra lista com sucesso",
        duration: 2000,
      });
    }
  };

  useEffect(() => {
    if (productsList.length > 0) {
      const sortedList = [...productsList];
      switch (sortCriteria) {
        case "alfabetica":
          sortedList.sort((a, b) => a.productName.localeCompare(b.productName));
          break;
        case "aleatorio":
          sortedList.sort(() => Math.random() - 0.5);
          break;
        default:
          break;
      }

      setProductsList(sortedList);
    }
  }, [sortCriteria]);

  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts(productsList);
    } else {
      setFilteredProducts(
        productsList.filter((product) =>
          product.productName.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
  }, [searchQuery, productsList]);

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

          <div className="px-4 py-6">
            <div className="flex items-center justify-between pb-3">
              <h1 className="font-bold text-xl md:text-2xl">Produtos Favoritos</h1>
            </div>

            <div className="flex flex-col xl:flex-row">
              <Card className="flex flex-col bg-foreground/5 rounded-2xl p-4 gap-4 border-foreground/30 flex-1">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-xl">Suas listas</h1>
                    <p className="text-xs text-foreground">
                      Gerencie suas listas de produtos
                    </p>
                  </div>

                  <Dialog
                    open={openModalCreateList}
                    onOpenChange={setOpeModalCreateList}
                  >
                    <DialogTrigger asChild>
                      <Button
                        className="px-4 flex items-center gap-4 rounded-xl gradient-primary text-black"
                        onClick={() => setOpeModalCreateList(true)}
                      >
                        <PlusCircle className="h-4 w-4" /> Adicionar Lista
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px] border border-border flex flex-col gap-10">
                      <DialogHeader>
                        <DialogTitle>Crie sua lista</DialogTitle>
                      </DialogHeader>
                      <div className="gap-2 py-4 flex justify-between">
                        <Input
                          value={nameNewList}
                          onChange={(e) => setNameNewList(e.target.value)}
                          className="rounded-xl bg-foreground/5 w-5/6 outline-none focus:border-foreground/50 border border-border"
                          placeholder="Nome da lista"
                        />
                        <Button
                          className="rounded-xl gradient-primary text-black w-1/4"
                          onClick={() => {
                            handleCreateListProductFavorite({ name: nameNewList });
                          }}
                        >
                          Criar
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <ul className="flex flex-col gap-3">
                  {list.map((list: any) => {
                    return (
                      <li
                        key={list.id}
                        className="w-full flex items-center justify-between border border-foreground/30 bg-background px-6 py-4 rounded-3xl"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="w-20 h-20 rounded-md">
                            <AvatarImage
                              className="bg-contain"
                              src={firstProductImages[list.id] || listProductPicture}
                            />
                          </Avatar>

                          <div className="flex flex-col gap-2">
                            <p>{list.name}</p>
                            <div className="flex items-center gap-2">
                              <Button
                                onClick={() => {
                                  setIdLIstSelected(list.id);
                                  if (idListSelected === list.id) {
                                    setIdLIstSelected(null);
                                  }
                                }}
                                className="px-4 flex items-center gap-4 py-2 border border-border rounded-xl bg-background hover:bg-foreground/10"
                              >
                                <PlusCircle className="h-3 w-3" />{" "}
                                {idListSelected
                                  ? idListSelected === list.id
                                    ? "Fechar Lista"
                                    : "Abrir lista"
                                  : "Abrir lista"}
                              </Button>

                              <Dialog
                                open={openModalUpdateName}
                                onOpenChange={setOpeModalUpdateName}
                              >
                                <DialogTrigger
                                  asChild
                                  onClick={() => setEditedName(list.name)}
                                >
                                  <Button
                                    className="rounded-xl border border-border h-10 w-10 p-0 bg-background hover:bg-foreground/10"
                                    onClick={() => {
                                      setEditedName(list.name);
                                      setEditedId(list.id);
                                      setOpeModalUpdateName(true);
                                    }}
                                  >
                                    <Settings className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[425px] border border-border flex flex-col gap-10 bg-background">
                                  <DialogHeader>
                                    <DialogTitle>Editar lista</DialogTitle>
                                  </DialogHeader>
                                  <div className="gap-4 py-4 flex justify-between">
                                    <Input
                                      value={editedName}
                                      className="rounded-xl bg-foreground/5 w-5/6 outline-none border border-border hover:border-foreground/50"
                                      placeholder="Nome da lista"
                                      onChange={(e) => setEditedName(e.target.value)}
                                    />
                                    <Button
                                      className="rounded-xl gradient-primary text-black w-1/4"
                                      onClick={() => {
                                        changeListName(editedId, editedName);
                                      }}
                                    >
                                      Editar
                                    </Button>
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </div>
                        </div>

                        <div>
                          <Button
                            className="rounded-xl border h-10 w-10 p-0 border-red-500 hover:opacity-80 hover:bg-opacity-80"
                            onClick={() => handleDeleteListProductFavorite(list.id)}
                          >
                            <Trash className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Card>

              <Card
                className={`${idListSelected ? "flex" : "hidden"
                  } flex-col p-4 gap-4 border border-foreground/30 rounded-2xl flex-1 bg-background rounded-l-none border-l-0`}
              >
                <div className="flex gap-6">
                  <div className="flex items-center">
                    <div
                      className={`relative w-full border border-border rounded-xl bg-card px-4 transition-all left-[5%]`}
                    >
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Search className="w-5 h-5 text-gray-400" />
                      </div>
                      <Input
                        type="text"
                        placeholder="Busque produtos"
                        className="w-full pl-6 bg-card text-white border-0 rounded-xl placeholder:text-gray-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <Select onValueChange={(value) => setSortCriteria(value)}>
                      <SelectTrigger className="h-full text-xs text-white rounded-xl flex items-center gap-2 w-[140px]">
                        {sortCriteria} <ChevronDown />
                      </SelectTrigger>
                      <SelectContent
                        side="bottom"
                        align="center"
                        className="text-white w-[140px] text-xs border border-gray-500 rounded-lg bg-card p-4"
                      >
                        <SelectGroup className="w-full flex flex-col gap-2 cursor-pointer">
                          <SelectItem value="alfabetica">Ordem alfabética</SelectItem>
                          <SelectItem value="aleatorio">Aleatório</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {filteredProducts.length > 0 ? (
                  <ul className="flex flex-col gap-3">
                    {filteredProducts?.map((product) => {
                      return (
                        <li
                          key={product.id}
                          className="w-full flex items-center justify-between border border-border bg-black px-4 py-2 rounded-2xl"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="w-16 h-16 rounded-md">
                              <AvatarImage
                                className="bg-cover"
                                src={product.productImageUrl}
                              />
                            </Avatar>

                            <div className="flex flex-col gap-2">
                              <p className="line-clamp-2">
                                {product.productName.split(" ").slice(0, 6).join(" ")}
                                ...
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <Dialog
                              open={openMoveProductModal}
                              onOpenChange={setOpenMoveProductModal}
                            >
                              <DialogTrigger asChild>
                                <Button
                                  className="rounded-xl border border-border h-10 w-10 p-0"
                                  onClick={() => {
                                    setOpenMoveProductModal(true);
                                    verifyProductsInList(
                                      product.productUrl,
                                      product.id
                                    );
                                  }}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>

                              <DialogContent className="sm:max-w-[425px] border border-border flex flex-col gap-10">
                                <DialogHeader>
                                  <DialogTitle>Adicionar em outras listas</DialogTitle>
                                </DialogHeader>
                                <div className="flex flex-col gap-2">
                                  <ul className="flex flex-col gap-2">
                                    {list.map((item: any) => {
                                      return (
                                        <li
                                          key={item.id}
                                          className="flex items-center gap-2 bg-card border border-border p-2 rounded-lg"
                                        >
                                          <Checkbox
                                            id={`checkbox-${item.id}`}
                                            className="rounded-xl border border-border"
                                            checked={idListsProductAdded.includes(
                                              item.id
                                            )}
                                            onCheckedChange={(checked) => {
                                              setIdListsProductAdded((prev) =>
                                                checked
                                                  ? [...prev, item.id]
                                                  : prev.filter(
                                                    (id) => id !== item.id
                                                  )
                                              );
                                            }}
                                          />
                                          <p>{item.name}</p>
                                        </li>
                                      );
                                    })}
                                  </ul>

                                  <Button
                                    onClick={() => {
                                      handleMoveToLists(
                                        productMoveId,
                                        idListSelected ? idListSelected : 0,
                                        idListsProductAdded
                                      );
                                    }}
                                    className="gradient-primary text-black hover:bg-foreground/90 rounded-xl w-full"
                                  >
                                    Salvar
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Button
                              onClick={() =>
                                window.open(product.productUrl, "_blank")
                              }
                              className="rounded-xl border border-border h-10 w-10 p-0"
                            >
                              <SquareArrowOutUpRight className="h-4 w-4" />
                            </Button>
                            <Button
                              onClick={() => {
                                deleteProductOneList(
                                  idListSelected ? idListSelected : 0,
                                  product.id
                                );
                              }}
                              className="rounded-xl border border-red-500 h-10 w-10 p-0"
                            >
                              <Trash className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="flex justify-center items-center flex-1">
                    <div className="flex flex-col items-center">
                      <Ghost className="h-36 w-36" />
                      <p>Nenhum produto encontrado</p>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
