import React, {
  createContext,
  useEffect,
  useState,
} from "react";
import useUserHook from "@/hooks/useUserHook";

// Tipos
type Theme = "dark" | "light";
type LayoutProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};
type LayoutContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: LayoutContextType = {
  theme: "dark",
  setTheme: () => null,
};

export interface ProductAlert {
  alertId: string;
  createdAt: string;
  message: string;
  productImage: string;
  productName: string;
  productUrl: string;
  publicId: string;
  clasName?: string;
  deleteNotiication: (id: string) => Promise<void>;
}

interface pageInfo {
  nextPage: number | null;
  prevPage: number | null;
  remainPages: number;
  totalItems: number;
  totalPages: number;
}

export interface NotificationInterace {
  pageInfo: pageInfo;
  data: ProductAlert[];
}

// Criando o Contexto
const LayoutContext = createContext<LayoutContextType>(initialState);

// Provider
export const LayoutProvider: React.FC<LayoutProviderProps> = ({
  children,
  defaultTheme = "dark",
  storageKey = "vite-ui-theme",
}) => {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  );
  //@ts-ignore
  const [urlParams, setUrlParams] = useState<Record<string, string>>({});

  const { userControllerGetUserPlan, userControllerGetFirst } = useUserHook();

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  const pathname = window.location.pathname;

  const handleRedirectWithUserParams = (path: string) => {
    const queryParams = new URLSearchParams(window.location.search).toString();
    window.location.href = `${path}?${queryParams}`;
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const params: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      params[key] = value;
    });
    setUrlParams(params);
  }, []);

  const verifyPlan = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const response = await userControllerGetUserPlan(token);
        const responseFirstPlan = await userControllerGetFirst();
        if (
          response.status === 404 &&
          !pathname.includes("/pricing") &&
          !pathname.includes("/thank-you")
        ) {
          handleRedirectWithUserParams("/pricing");
        } else if (
          !responseFirstPlan.data.isFirstSubscribe &&
          !pathname.includes("/renewal") &&
          response.data.status !== "ACTIVE"
        ) {
          handleRedirectWithUserParams("/renewal");
        } else if (
          !pathname.includes("/pricing") &&
          !pathname.includes("/thank-you") &&
          !pathname.includes("/renewal") &&
          response.data.status !== "ACTIVE"
        ) {
          handleRedirectWithUserParams("/pricing");
        }
      }
    } catch (error) {
      console.error("Erro ao verificar plano:", error);
    }
  };


  useEffect(() => {
    verifyPlan();
  }, []);

  // async function deleteNotification(notId: string): Promise<void> {
  //   await deleteUserNotiication(notId);
  //   const newNotification = await findAllUserNotification(actualPage * 10, 1);
  //   setNotification({
  //     data: newNotification.data.data,
  //     pageInfo: newNotification.data.pageInfo,
  //   });
  // }

  return (
    <LayoutContext.Provider
      value={{ theme, setTheme }}
    >
      {/* Sidebar */}
      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col thin-scrollbar transition-all justify-center"
            }`}
      >
        <main className="flex-1 overflow-y-auto h-screen">
          {children}
        </main>
      </div>
    </LayoutContext.Provider>
  );
};
