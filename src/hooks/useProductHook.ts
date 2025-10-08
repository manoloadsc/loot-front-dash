import { Api } from "@/client/api";

function useProductFavoriteHook() {
  const getListsProductFavorite = async (token: string) => {
    try {
      const res = await Api.get("/api/user/favorite-product/list", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res;
    } catch (error) {
      console.error("Erro ao buscar produtos favoritos:", error);
      throw new Error("Erro ao buscar produtos favoritos"); // Melhor para o tratamento de erro
    }
  };

  const createListProductfavorite = async (token: string, name: string) => {
    try {
      const res = await Api.post(
        "/api/user/favorite-product/create-list",
        {
          name,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res;
    } catch (error) {
      console.error("Erro ao buscar produtos favoritos:", error);
      throw new Error("Erro ao buscar produtos favoritos"); // Melhor para o tratamento de erro
    }
  };

  const UpdateNameListProductFavorite = async (
    token: string,
    listId: number,
    name: string
  ) => {
    try {
      const res = await Api.patch(
        "/api/user/favorite-product/list-name",
        {
          listId,
          name,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res;
    } catch (error) {
      console.error("Erro ao renomear lista:", error);
      throw new Error("Erro ao renomear lista"); 
    }
  };

  const deleteListProductFavorite = async (token: string, listId: number) => {
    if (listId === 2) return;

    try {
      const res = await Api.delete("/api/user/favorite-product/list", {
        params: { listId },
        headers: { Authorization: `Bearer ${token}` }
      })
      return res;
    } catch (error) {
      console.error("Erro ao renomear lista:", error);
      throw new Error("Erro ao renomear lista"); 
    }
  }

  const getProductsFavorites = async (
      page: number,
      perPage: number,
      listId: number,
      token: string
  ) => {
    try {
      const res = await Api.get("/api/user/favorite-product/find", {
        params: { listId, page, perPage },
        headers: { Authorization: `Bearer ${token}` }
      })
      return res;
    } catch (error) {
      console.error("Erro ao renomear lista:", error);
      throw new Error("Erro ao renomear lista"); 
    }
  }

  const deleteProductFavorite = async (token: string, listId: number, productId: string) => {
    try {
      const res = await Api.delete("/api/user/favorite-product", {
        params: { listId, productId },
        headers: { Authorization: `Bearer ${token}` }
      })
      return res;
    } catch (error) {
      console.error("Erro ao renomear lista:", error);
      throw new Error("Erro ao renomear lista"); 
    }
  }

  const verifyListsProducts = async(token: string, url: string) => {
      try {
        const res = await Api.get("/api/user/favorite-product/lists-by-url", {
          params : {url},
          headers: { Authorization: `Bearer ${token}` },
        })

        return res
      } catch (error) {
        console.error("Erro ao renomear lista:", error);
        throw new Error("Erro ao renomear lista"); 
      }
  }

  const moveToLists = async(token: string, productId: string, fromListId: number, toListIds: number[]) => {
    try {
      const res = await Api.post("/api/user/favorite-product/move", 
      {
        productId,
        fromListId,
        toListIds
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      })

      return res
    } catch (error) {
      console.error("Erro ao mover produto:", error);
      throw new Error("Erro ao mover produto"); 
    }
  }

  return {
    getListsProductFavorite,
    createListProductfavorite,
    UpdateNameListProductFavorite,
    deleteListProductFavorite,
    getProductsFavorites,
    deleteProductFavorite,
    verifyListsProducts,
    moveToLists
  };
}

export default useProductFavoriteHook;
