import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { Button } from "./ui/button";
import { Bell, Trash2Icon } from "lucide-react";
import { NotificationInterace, ProductAlert } from "./layout-provider";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import {
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
  Drawer,
  DrawerTitle,
  DrawerDescription,
} from "./ui/drawer";
import { useTranslation } from "react-i18next";

interface NotificationProductsProps {
  className?: string;
  data: NotificationInterace;
  isLoading: boolean;
  lastItemRef: any;
  hasMore: boolean;
  deleteNotification: (id: string) => Promise<void>;
}

interface NotificationIconProps {
  notificationCount: number;
  className?: string;
  iconClassName?: string; // Adicionada propriedade para personalização da cor do ícone
}

function parseMessage(message: string) {
  const patterns = [
    {
      type: "price_minimum_with_percentual",
      regex: /\*Preço inicial:\*(\d+(?:\.\d+)?)\*Preço atual:\*(\d+(?:\.\d+)?)\*Percentual:\*(\d+)%/,
      fields: ["precoInicial", "precoAtual", "percentual"],
    },
    {
      type: "price_minimum_without_percentual",
      regex: /\*Preço inicial:\*(\d+(?:\.\d+)?)\*Preço atual:\*(\d+(?:\.\d+)?)\*Preço mímino:\*(\d+(?:\.\d+)?)/,
      fields: ["precoInicial", "precoAtual", "precoMinimo"],
    },
    {
      type: "price_maximum",
      regex: /\*Preço inicial:\*(\d+(?:\.\d+)?)\*Preço atual:\*(\d+(?:\.\d+)?)\*Preço máximo:\*(\d+(?:\.\d+)?)/,
      fields: ["precoInicial", "precoAtual", "precoMaximo"],
    },
    {
      type: "rank",
      regex: /\*Rank inicial:\*(\d+)\*Rank atual:\*(\d+)\*Rank máximo:\*(\d+)/,
      fields: ["rankInicial", "rankAtual", "rankMaximo"],
    },
  ];

  for (const pattern of patterns) {
    const match = message.match(pattern.regex);
    if (match) {
      const result: any = { type: pattern.type };

      // Extrair a parte da mensagem antes do primeiro grupo do regex
      const messageBeforeData = message.split(pattern.regex)[0].trim();

      pattern.fields.forEach((field, index) => {
        result[field] = parseFloat(match[index + 1]) || parseInt(match[index + 1], 10);
      });

      // Adicionar a mensagem antes dos dados extraídos
      result.messageBeforeData = messageBeforeData;

      return result;
    }
  }

  return null; // Retorna null se não encontrar uma correspondência
}



function ProductItem({
  productImage,
  productName,
  message,
  productUrl,
  deleteNotiication,
  publicId,
}: ProductAlert) {
  const parsedMessage = parseMessage(message);
  return (
    <div className="h-auto scale-[98%] rounded-lg hover:cursor-pointer dark:hover:brightness-110 transition-all hover:bg-gray-200 hover:ring-1 ring-gray-300 outline-none bg-gray-100 dark:bg-black">
      <div className="flex flex-col items-center p-4">
        {/* Imagem e nome do produto */}
        <div className="flex items-center space-x-4">
          <a href={productUrl} target="_blank" className="flex items-center w-full">
            <img
              src={productImage}
              className="size-20 bg-gray-400 mr-3 rounded-full shadow-lg"
              alt={productName}
            />
            <div className="flex flex-col justify-start w-9/12 lg:w-10/12 pt-2">
              <h2 className="text-sm lg:text-md font-semibold text-gray-800 dark:text-gray-200 line-clamp-2">
                {productName}
              </h2>
              <span className="text-xs lg:text-sm font-light text-gray-600 dark:text-gray-400 line-clamp-3">
                {parsedMessage.messageBeforeData}
              </span>
            </div>
          </a>
          <Trash2Icon
            className="size-8 border-none font-thin text-red-600 hover:brightness-105"
            onClick={(e) => {
              deleteNotiication(publicId);
              e.stopPropagation();
            }}
          />
        </div>

        {parsedMessage && (
          <div className="mt-2 text-xs text-gray-700 p-2 rounded-lg w-full flex flex-wrap gap-2">
            {parsedMessage.type === "price_minimum_with_percentual" && (
              <div className="flex gap-2">
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço inicial: {parsedMessage.precoInicial}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço atual: {parsedMessage.precoAtual}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Percentual: {parsedMessage.percentual}%</Badge>
              </div>
            )}
            {parsedMessage.type === "price_minimum_without_percentual" && (
              <div className="flex gap-2">
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço inicial: {parsedMessage.precoInicial}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço atual: {parsedMessage.precoAtual}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço mínimo: {parsedMessage.precoMinimo}</Badge>
              </div>
            )}
            {parsedMessage.type === "price_maximum" && (
              <div className="flex gap-2">
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço inicial: {parsedMessage.precoInicial}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço atual: {parsedMessage.precoAtual}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Preço máximo: {parsedMessage.precoMaximo}</Badge>
              </div>
            )}
            {parsedMessage.type === "rank" && (
              <div className="flex gap-2">
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Rank inicial: {parsedMessage.rankInicial}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Rank atual: {parsedMessage.rankAtual}</Badge>
                <Badge className="gap-2 bg-slate-600 dark:bg-slate-200 dark:hover:bg-slate-200 p-2 hover:bg-slate-600">Rank máximo: {parsedMessage.rankMaximo}</Badge>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}


export function NotificationIcon({
  notificationCount,
  className,
  iconClassName,
}: NotificationIconProps) {
  return (
    <div
      className={cn("relative inline-flex text-foreground", className)}
      aria-label={`${notificationCount}`}
    >
      <Bell className={cn("h-5 rounded-full text-foreground", iconClassName)} />
      {notificationCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-2 -right-5 h-4 min-w-4 flex text-foreground items-center justify-center rounded-full px-1 text-xs font-bold"
        >
          {notificationCount > 99 ? "99+" : notificationCount}
        </Badge>
      )}
    </div>
  );
}

export function NotificationProductsDropdown({
  className,
  data,
  isLoading,
  hasMore,
  lastItemRef,
  deleteNotification,
}: NotificationProductsProps) {

  const { t } = useTranslation()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button
          className={`flex items-center h-12 w-12 border-gray-500 bg-none scale-[87%] border hover:brightness-95 focus:outline-none rounded-full ${className} `}
        >
          <NotificationIcon
            notificationCount={data.pageInfo.totalItems}
            iconClassName="text-foreground"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="hidden lg:block lg:w-[50em] p-4 bg-background relative right-5 top-2 border-1 z-[100] rounded-md ring-1 ring-foreground/30 pb-1 transition-transform duration-200">
        <DropdownMenuLabel className="pl-2 py-2 text-2xl font-semibold">
          {t("layoutProvide.alerts")}
        </DropdownMenuLabel>
        <DropdownMenuGroup className="flex gap-1 flex-col h-80 overflow-x-auto my-3">
          {data.data.length > 0 ? (
            data.data.map((notification, index) => {
              const isLastItem = index === data.data.length - 1;
              return (
                <div
                  key={notification.publicId}
                  ref={isLastItem ? lastItemRef : null}
                >
                  <DropdownMenuItem>
                    <ProductItem
                      alertId={notification.alertId}
                      createdAt={notification.createdAt}
                      message={notification.message}
                      productImage={notification.productImage}
                      productName={notification.productName}
                      productUrl={notification.productUrl}
                      publicId={notification.publicId}
                      deleteNotiication={deleteNotification}
                    />
                  </DropdownMenuItem>
                </div>
              );
            })
          ) : (
            <p className="pl-2">{t("layoutProvide.noFoundNotification")}</p>
          )}
          {isLoading && hasMore && (
            <p className="pl-2">{t("layoutProvide.moreInfo")}</p>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function NotificationDrawer({
  data,
  isLoading,
  hasMore,
  lastItemRef,
  deleteNotification,
}: NotificationProductsProps) {
  const { t } = useTranslation()
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          className={`lg:block bg-none hover:brightness-95 focus:outline-none`}
        >
          <NotificationIcon
            notificationCount={data.pageInfo.totalItems}
            iconClassName="text-foreground"// Personalizar cor aqui
          />
        </Button>
      </DrawerTrigger>
      <DrawerContent className="h-2/3">
        <DrawerHeader>
          <DrawerTitle>Notificações</DrawerTitle>
          <DrawerDescription>Todas as suas notificações</DrawerDescription>
        </DrawerHeader>
        <div className="overflow-y-auto pb-5">
          {data.data.length > 0 ? (
            data.data.map((notification, index) => {
              const isLastItem = index === data.data.length - 1;
              return (
                <div
                  key={notification.publicId}
                  ref={isLastItem ? lastItemRef : null}
                >
                  <ProductItem
                    alertId={notification.alertId}
                    createdAt={notification.createdAt}
                    message={notification.message}
                    productImage={notification.productImage}
                    productName={notification.productName}
                    productUrl={notification.productUrl}
                    publicId={notification.publicId}
                    deleteNotiication={deleteNotification}
                  />
                </div>
              );
            })
          ) : (
            <p className="pl-2">{t("layoutProvide.noFoundNotification")}</p>
          )}
        </div>
        {isLoading && hasMore && (
          <p className="pl-2">{t("layoutProvide.moreInfo")}</p>
        )}
      </DrawerContent>
    </Drawer>
  );
}
